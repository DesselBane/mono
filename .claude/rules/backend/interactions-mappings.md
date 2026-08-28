---
paths:
  - "products/bissantz-service/DeltaMaster.Domain/**/Interactions/**/Dtos/**/*Mapping*.cs"
---

# Interaction Mappings

```csharp
internal static class FooMapping
{
    public static FooDto ToDomainDto(this FooEntity entity) => new()
    {
        Id = (Guid)entity.Id,
        Name = entity.Name,
    };
}
```

- `internal static` class, one per aggregate.
- Only extension methods — no constructor injection, no state.
- Named `ToDomainDto` for entity → DTO direction.
- Name `ToDomain` for DTO -> entity direction.
