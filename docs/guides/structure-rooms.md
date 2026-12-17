---
title: Structure Rooms and Loot
menu_title: Structure Rooms
blurb: Add your own rooms to trial chambers and other structures, and swap loot drops, all from JSON.
---

# Structure Rooms and Loot

Added in Argon 1.2.1. A mod or a plain datapack can add rooms to vanilla structures without replacing vanilla files, so any number of packs can add to the same structure without overwriting each other. Argon also adds a loot modifier that swaps a loot table's drop for your item at a set chance.

## Adding rooms to a structure

Put a JSON file in `data/<namespace>/argon/pool_additions/`. The file name can be anything. Each file adds entries to one template pool:

```json
{
  "pool": "minecraft:trial_chambers/chambers/end",
  "elements": [
    {
      "weight": 10,
      "element": {
        "element_type": "argon:limited",
        "id": "example:secret_room",
        "chance_per_structure": 0.25,
        "max_per_structure": 1,
        "element": {
          "element_type": "minecraft:single_pool_element",
          "location": "example:secret_room",
          "processors": "minecraft:empty",
          "projection": "rigid"
        }
      }
    }
  ]
}
```

| Key | Type | Description | Required | Fallback |
|---|---|---|---|---|
| `pool` | Identifier | The template pool to add to. Any jigsaw structure's pool works: trial chambers, villages, bastions, ancient cities and so on. | Yes | |
| `elements` | List | The entries to add. | Yes | |
| `elements[].element` | Pool element | Any pool element, written the same way as in a vanilla template pool. | Yes | |
| `elements[].weight` | Integer | How often it is picked from the pool compared to the pool's other entries. | No | `1` |

Additions are applied when the world loads and only change chunks generated after that. A file that names a pool that doesn't exist is skipped with a warning in the log.

### Your room's template

Rooms are ordinary structure `.nbt` files in `data/<namespace>/structure/`. A room joins the structure through a jigsaw block at its doorway, the same way vanilla rooms do. For a trial chamber end room, use a jigsaw named `minecraft:in_connector` with the target `minecraft:empty`, facing out of the room. If the room doesn't fit where it's picked, the game tries another entry, so very large rooms appear less often than their chance suggests.

## Limiting how often a room appears

Wrap the element in `argon:limited` to control how often it appears, beyond its weight.

| Key | Type | Description | Required | Fallback |
|---|---|---|---|---|
| `element` | Pool element | The room itself. | Yes | |
| `id` | String | A name for the room. Rooms that share an ID share their limits. | Yes | |
| `chance_per_structure` | Float (0 to 1) | Share of structures that may have the room at all, so `0.2` means about one in five. The roll depends on the world seed and where the structure is, so a structure always gets the same result, and rooms with different IDs roll separately. | No | `1.0` |
| `max_per_structure` | Integer | The most copies of the room one structure can have. `0` means no limit. | No | `0` |
| `chance_per_attempt` | Float (0 to 1) | Chance that each time the room is picked, it's allowed to be used. When it's refused, the slot gets another room. Good for rooms that should be rare but can appear more than once. | No | `1.0` |

`chance_per_structure` and `max_per_structure` are the easiest way to say "about 20% of trial chambers get one of these, never two". `chance_per_attempt` suits a group of rare rooms where every pick should be a small chance.

## Replacing loot at a chance

`argon:replace_with_chance` is a global loot modifier. When one of the listed loot tables is rolled, it replaces the whole drop with your item at that table's chance. It's useful for rare finds in suspicious sand, chests and other loot.

Put the modifier in `data/<namespace>/loot_modifiers/`. Every file in that folder is loaded, so nothing else needs listing:

```json
{
  "type": "argon:replace_with_chance",
  "conditions": [],
  "chances": {
    "minecraft:archaeology/desert_pyramid": 0.015,
    "minecraft:archaeology/trail_ruins_rare": 0.02
  },
  "item": {
    "id": "example:ancient_coin",
    "count": 1,
    "components": {
      "minecraft:rarity": "rare"
    }
  }
}
```

| Key | Type | Description | Required | Fallback |
|---|---|---|---|---|
| `chances` | Map of loot table ID to Float (0 to 1) | Which loot tables it applies to, and the chance for each one. | Yes | |
| `item.id` | Identifier | The item to drop instead. | Yes | |
| `item.count` | Integer (1 to 99) | How many. | No | `1` |
| `item.components` | Data components | Components to put on the item, the same as in `/give` or a loot table. | No | none |
| `conditions` | List | Normal loot conditions that must also pass. Use `[]` for none. | Yes | |
| `priority` | Integer | Order this modifier runs in compared to other loot modifiers. | No | `1000` |

Items and components from any mod can be used here, since the item is only created when the loot is rolled.
