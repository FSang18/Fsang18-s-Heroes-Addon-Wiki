---
title: Recipe Data Generation
menu_title: Recipe Datagen
blurb: Generate Tech Table and Chemical Synthesizer recipes from Java.
---

# Recipe Data Generation

Mods that depend on Argon can generate recipes instead of writing the JSON by hand, with the builders in `net.argon.mod.datagen`. They are used like vanilla recipe builders inside a `RecipeProvider`.

| Builder | Makes |
|---|---|
| `TechCraftingRecipeBuilder` | Timed recipes for the Tech Table's Craft tab (`argon:tech_table_crafting`). |
| `TechTableRecipeBuilder` | Tech Table recipes that turn one item into another. |
| `ChemicalSynthesizingRecipeBuilder` | Chemical Synthesizer recipes. |

## Examples

```java
TechCraftingRecipeBuilder.item(Items.DIAMOND, 2)
        .pattern("ccc").pattern("cdc").pattern("ccc")
        .define('c', Items.COPPER_INGOT)
        .define('d', Items.DIAMOND)
        .tool(Ingredient.of(Items.SHEARS), ToolRequirement.Mode.DAMAGED, 3)
        .time(200)
        .save(output, "mymod:diamonds");

TechCraftingRecipeBuilder.suitSet(Identifier.parse("mymod:hero"))
        .requires(Items.RED_WOOL, 4)
        .requires(Items.GOLD_INGOT)
        .name(Component.translatable("recipe.mymod.hero"))
        .save(output);

TechTableRecipeBuilder.modify(Items.IRON_CHESTPLATE)
        .center(Items.REDSTONE)
        .result(Items.NETHERITE_CHESTPLATE)
        .save(output, "mymod:upgraded_chestplate");

ChemicalSynthesizingRecipeBuilder.synthesize(MyFluids.SERUM.get(), 250)
        .input(Fluids.WATER, 1000)
        .requires(Items.SUGAR)
        .requires(Items.SPIDER_EYE)
        .time(200)
        .extractWith(Items.GLASS_BOTTLE)
        .save(output);
```

Without `save(output, id)` the recipe is named after its result. `unlockedBy` adds an unlock advancement as vanilla builders do, and is optional.

## Builder methods

### TechCraftingRecipeBuilder

| Method | What it does |
|---|---|
| `item(...)` or `suitSet(id)` | Starts a recipe that gives an item, or every piece of a Palladium suit set. |
| `pattern(row)` and `define(symbol, ...)` | A shaped recipe, with an optional count per symbol. |
| `requires(...)` | An ingredient of a shapeless recipe, with an optional count. |
| `noMirror()` | Stops a shaped recipe working mirrored. |
| `tool(ingredient, mode, amount)` | An item needed in the tool slot. |
| `time(ticks)` | Crafting time. |
| `name(component)` | The name shown above the preview. |

### TechTableRecipeBuilder

| Method | What it does |
|---|---|
| `modify(base)` | Starts a recipe for the given base item. |
| `center(item)` | The item used on it. |
| `assembler(id)` | Sets the recipe's assembler. |
| `result(item)` | The item it becomes. |

### ChemicalSynthesizingRecipeBuilder

| Method | What it does |
|---|---|
| `synthesize(fluid, amount)` | Starts a recipe that makes this much of a fluid. |
| `input(fluid, amount)` | A fluid taken from the input tank. |
| `requires(...)` | An item needed in the grid. |
| `time(ticks)` | How long it takes. |
| `extractWith(item)` | The container used to take the result out. |
