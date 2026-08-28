---
paths:
  - "products/bissantz-service/DeltaMaster.Domain/**/Interactions/Dtos/**/Dtos/**/*.cs"
---

# Polymorphic DTOs

When a domain concept maps to a type hierarchy, use an abstract base record with `[JsonPolymorphic]` and `[JsonDerivedType]` attributes.

## Structure

```csharp
[JsonPolymorphic(TypeDiscriminatorPropertyName = "__typename")]
[JsonDerivedType(typeof(FooBarDto), "bar")]
[JsonDerivedType(typeof(FooBazDto), "baz")]
public abstract record FooDto
{
    public abstract FooKind Kind { get; }

    [Required]
    public required DateTimeOffset TimeStamp { get; init; }
}

public abstract record FooBarDto : FooDto
{
    public override FooKind Kind { get; } = FooKind.Bar;
}

public sealed record FooBazDto : FooBarDto
{
    [Required(AllowEmptyStrings = false)]
    public required string Text { get; init; }
}
```

- The base is `abstract record`; intermediate layers are `abstract record`; leaf types are `sealed record`.
- The discriminator property is always named `__typename`.
- All `[JsonDerivedType]` registrations live on the root base only.

## Mapping

Mapping uses a `switch` on the concrete entity type; unhandled cases throw `InvalidOperationException`:

```csharp
public static FooDto ToDomainDto(this FooEntity entity) => entity switch
{
    FooBar bar => new FooBarDto { TimeStamp = bar.TimeStamp, ... },
    FooBaz baz => new FooBazDto { TimeStamp = baz.TimeStamp, Text = baz.Text },
    _ => throw new InvalidOperationException("none exhaustive switch"),
};
```
