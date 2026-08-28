---
paths:
  - "products/bissantz-service/DeltaMaster.Domain/**/Interactions/Validation/**/*.cs"
---

# Interaction Validators

Commands use FluentValidation. Validators live in `Validation/` inside the Interactions folder.

```csharp
public sealed class CreateFooCommandValidator : AbstractValidator<CreateFooCommand>
{
    public CreateFooCommandValidator()
    {
        RuleFor(static c => c.Input.Name)
            .NotNull()
            .WithErrorCode("nameNullOrEmpty");

        RuleFor(static c => c.Input.Name)
            .NotEmpty()
            .WithErrorCode("nameNullOrEmpty");
    }
}
```

- `public sealed`, extends `AbstractValidator<TCommand>`.
- Each rule has a `.WithErrorCode(...)` in camelCase.
- One validator per command; queries are not validated here.
- Handler invokes the validator first and short-circuits on failure.
