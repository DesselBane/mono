---
paths:
  - "products/bissantz-service/DeltaMaster.Domain/**/Interactions/**/Dtos/**/*.cs"
---

# Interaction DTOs

DTOs live in `Dtos/` inside the Interactions folder.

```csharp
// output DTO
public sealed record FooDto
{
    [Required]
    public required Guid Id { get; init; }

    [Required(AllowEmptyStrings = false)]
    public required string Name { get; init; }
}

// input DTO
public sealed record CreateFooInputDto
{
    [Required(AllowEmptyStrings = false)]
    public required string Name { get; init; }

    public string? OptionalProp { get; init; }   // nullable, no [Required]
}
```

- Always `public sealed record` with `init`-only properties.
- Decorate required properties with `[Required]` (strings also use `AllowEmptyStrings = false`).
- Optional properties are nullable and carry no `[Required]`.
- DTOs are **never** reused across features.
- For type hierarchies (polymorphic message types) see [interactions-polymorphic-dtos.md](interactions-polymorphic-dtos.md).
