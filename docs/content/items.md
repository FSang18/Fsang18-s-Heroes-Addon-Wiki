---
title: Items
---

# Items

| Item | ID | What it is |
|---|---|---|
| Structure Capsule | `argon:structure_capsule` | Holds a captured structure. Right-click a block to place the structure next to it, turned to face the way you are looking. The capsule is used up. |
| Empty DNA Vial | `argon:empty_dna_vial` | Used at a [DNA Transfer Station](../guides/dna-transfer.md) to take a power from a player. |
| Filled DNA Vial | `argon:filled_dna_vial` | Holds a power. Does nothing by itself, it needs the DNA Power Transfer Machine. |

## Hammers

Argon adds the hammer tool type, not hammers of its own. A pack makes one with the `argon:hammer` item type, or turns any item into a hammer with the `argon:hammer` data component. Hammers are heavy tools that stagger what they hit.

- A hit applies the [Stagger](effects.md) effect, which slows the target. Creatures in the `argon:stagger_immune` tag ignore it, and `argon:stagger_reduced` creatures are slowed less.
- Add a pack's hammers to the `argon:hammers` item tag so the hammer enchantments can go on them.

### Hammer enchantments

Argon adds `argon:hammers` to the vanilla melee weapon, durability and mining enchantment tags. Only items in that tag get the enchantments below, so a hammer made with the item type or the data component still needs to be in the tag.

| Enchantment | Why it applies |
|---|---|
| Sharpness, Smite, Bane of Arthropods | Hammers are in `minecraft:enchantable/melee_weapon`, which vanilla counts as a sharp weapon. |
| Fire Aspect, Knockback, Looting | Also from `minecraft:enchantable/melee_weapon`. |
| Unbreaking, Mending | Hammers are in `minecraft:enchantable/durability`. |
| Curse of Vanishing | Vanilla allows it on everything in the durability tag. |
| Efficiency | Hammers are in `minecraft:enchantable/mining`. |
| [Concussion](#concussion) | Argon's own enchantment, which supports `#argon:hammers`. |

Hammers can't take Fortune or Silk Touch, since those need a pickaxe, axe, shovel or hoe. Sweeping Edge is for swords only, and the mace and spear enchantments (Density, Breach, Wind Burst, Lunge) don't apply either. A pack that wants one of these on its hammers can add `argon:hammers` to the matching `minecraft:enchantable/*` tag.

Anvils and enchanted books work on any hammer in the tag. The enchanting table also needs the hammer's tool material to have enchantability above 0.

## Enchantments

Argon adds two enchantments.

| Enchantment | ID | Max level | What it does |
|---|---|---|---|
| Concussion | `argon:concussion` | III | Makes the [Stagger](effects.md) a hammer hit applies last 3 ticks longer per level. Works on items in `argon:hammers`, in the main hand. Hammers whose stagger has `supports_concussion` set to false ignore it. It's in the non-treasure enchantment tag, so the enchanting table, villager trades and random loot can offer it. |
| Locked | `argon:locked_slot` | I | Not one to apply yourself. The [Lock Slots](../reference/abilities.md#argonlock_slots) ability puts it on an item to mark the slot as locked, hides the enchantment list and removes the glint, and takes it off again when the slot unlocks. Nothing supports it, so it can't be enchanted or found in loot. |

### Concussion

Concussion has a cost range of 5 to 25 at level I and 10 more per level above that, weight 2 and an anvil cost of 4.
