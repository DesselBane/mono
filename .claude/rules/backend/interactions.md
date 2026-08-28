---
paths:
  - "products/bissantz-service/DeltaMaster.Domain/**/Interactions/**/*.cs"
---

# Interactions (CQRS) conventions

Interactions live under `DeltaMaster.Domain/<Topic>/Interactions/` and implement the MediatR CQRS pattern using **Ardalis.Result** as the return wrapper.

## File layout

```
<Topic>/Interactions/
  <Name>Command.cs                  # or <Name>Query.cs
  <Name>CommandHandler.cs           # or <Name>QueryHandler.cs
  Dtos/
    <Name>Dto.cs                    # read/output DTO
    <Name>InputDto.cs               # write/input DTO
    <Name>Mapping.cs                # extension-method mapper, one per aggregate
  Validation/
    <Name>CommandValidator.cs       # FluentValidation, commands only
```

## Commands vs Queries

| Kind    | Implements                              | Returns                  |
|---------|-----------------------------------------|--------------------------|
| Query   | `IRequest<Result<T>>`                   | existing data            |
| Command | `IRequest<Result<T>>` (often `Result<Guid>` or `Result`) | mutating operation |

## Request class

```csharp
public sealed class CreateFooCommand : IRequest<Result<Guid>>
{
    public required CreateFooInputDto Input { get; init; }
}
```

- `public sealed` record-like class (not a record).
- Query parameters are properties on the class itself, not wrapped in an input DTO.
- Commands with payload carry a single `Input` property typed to an `InputDto`.

## Handler class

```csharp
internal sealed class CreateFooCommandHandler : SecurityContextAwareHandlerBase,
    IRequestHandler<CreateFooCommand, Result<Guid>>
{
    // constructor-injected services
    public async Task<Result<Guid>> Handle(CreateFooCommand request, CancellationToken cancellationToken)
    {
        // 1. validate (commands only)
        if (await _validator.ValidateAsync(request, cancellationToken) is { IsValid: false } result)
        {
            _logger.LogDebug("Validation of {RequestName} failed with {Errors}", nameof(CreateFooCommand), result.ToString());
            return Result.Invalid(result.AsErrors());
        }

        // 2. authorization
        if (!await _roleManagement.IsUserInRoleForSystemAsync(RoleType.Foo))
            return Result.Forbidden();

        // 3. business logic via domain services

        // 4. return
        return (Guid)entity.Id;
    }
}
```

- Always `internal sealed`.
- Extends `SecurityContextAwareHandlerBase` when the user/security context is needed.
- Guard order: **validate → authorize → business logic → return**.
- Use `GetUserSecurityContextOrThrow()` / `GetSecurityContext()` from the base class; never access the context provider directly.

## DTOs

See [interactions-dtos.md](interactions-dtos.md).

## Mappings

See [interactions-mappings.md](interactions-mappings.md).

## Validators

See [interactions-validators.md](interactions-validators.md).
