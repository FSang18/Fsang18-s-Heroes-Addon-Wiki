---
title: Customize Slots
blurb: Give any item its own slots, buttons and color pickers.
---

# Customize Slots

A customization file gives an item its own **slots**, **buttons** and **color pickers** on the Tech Table's Customize tab. The player puts the item in the top slot, and everything the pack defined for it appears.

`data/<namespace>/argon/tech_table_customization/<name>.json`

## A full example

A gauntlet that takes a core and a dye chip.

```json
{
  "items": "example:gauntlet",
  "slots": [
    {
      "id": "example:core",
      "accepts": "#example:gauntlet_cores",
      "preview": "minecraft:diamond",
      "functions": [
        { "type": "argon:add_power", "power": "example:gauntlet_powered", "slots": "mainhand" }
      ],
      "variants": [
        {
          "items": "minecraft:netherite_ingot",
          "functions": [
            { "type": "argon:attribute_modifier", "attribute": "minecraft:attack_damage", "amount": 4, "slots": "mainhand" },
            { "type": "argon:tooltip", "text": "Netherite core" }
          ]
        }
      ]
    },
    {
      "id": "example:dye_chip",
      "accepts": "example:chip"
    }
  ],
  "toggles": [
    {
      "id": "example:overdrive",
      "title": "Overdrive",
      "requires": ["example:core"],
      "functions": [ { "type": "argon:tooltip", "text": "Overdrive on" } ]
    }
  ],
  "colors": [
    {
      "id": "example:trim",
      "title": "Trim",
      "component": "minecraft:dyed_color",
      "requires": ["example:dye_chip"]
    }
  ]
}
```

While a core is in the gauntlet, it gives the power in the main hand. A netherite core also adds attack damage. The Overdrive button appears once a core is in, and the Trim color picker appears once the chip is in.

## On the screen

Slots are on the left. Color pickers and buttons share a panel on the right, under a **Color** tab and a **Style** tab, and an item with no color to edit opens straight to Style.

- The Style tab shows buttons as dials: an icon between two arrows. The icon is the item with that button's choice applied, and pointing at it names the button and the choice. The right arrow, or the icon, steps to the next choice and the left arrow steps back.
- The panel shows five dials at a time and scrolls with the mouse wheel.
- The slot column shows three slots at a time and scrolls when there are more.
- The chestplate button in the top right corner shows or hides the armor the player is wearing in the preview, and is lit while armor is shown. It starts hidden and is remembered until the game closes. A worn piece in the same armor slot as the item being edited is left off.

## File settings

| Key | Description | Required | Fallback |
|---|---|---|---|
| `items` | The item, item tag (`"#namespace:tag"`) or list of them that the file applies to. | Yes | |
| `slots` | The item's slots. | No | Empty |
| `toggles` | The item's buttons. | No | Empty |
| `colors` | The item's color pickers. | No | Empty |
| `item_preview` | `true` shows the item itself in the preview instead of your player. Scroll to zoom. | No | `false` |
| `replace` | `true` throws away what earlier files defined for the item. | No | `false` |
| `priority` | Files with a higher number are applied later. | No | `0` |

## Slots

| Key | Description | Required | Fallback |
|---|---|---|---|
| `id` | A unique name for the slot. The inserted item is saved under it. | Yes | |
| `accepts` | Items or item tags that can go in. | Yes | |
| `preview` | An item shown faintly while the slot is empty. | No | None |
| `max_stack` | How many items fit, from 1 to 99. | No | `1` |
| `functions` | [Module functions](../../reference/module-functions.md) active while the slot is filled. | No | Empty |
| `variants` | Extra functions for particular inserted items. Each has `items` and `functions`. | No | Empty |
| `legacy_index` | Reads an item saved in the vanilla container component at this position, for items that used the older Java slot system. | No | None |

## Buttons

| Key | Description | Required | Fallback |
|---|---|---|---|
| `id` | A unique name for the button. | Yes | |
| `title` | The button's name. | Yes | |
| `on` | The choice shown while on. | No | "ON" |
| `off` | The choice shown while off. | No | "OFF" |
| `component` | A data component to store the button's state in, so models and render layers can read it. An on and off button needs a true or false component, an option button a text component. | No | Stored by Argon |
| `requires` | Slot IDs that must be filled for the button to appear. | No | Empty |
| `requires_options` | Other option buttons that must be on certain choices for the button to appear. See [Buttons that follow other buttons](#buttons-that-follow-other-buttons). | No | Empty |
| `functions` | Functions active while the button is on. | No | Empty |
| `off_functions` | Functions active while the button is off. | No | Empty |
| `options` | A list of choices that turns this into an [option button](#option-buttons). | No | Empty |

### Option buttons

A button with `options` steps through a list of choices, in either direction, wrapping round at both ends. The first option is chosen until the player picks another, and the choice stays on the item even while a required slot is empty.

```json
"toggles": [
  {
    "id": "example:crest",
    "title": "Crest",
    "requires": ["example:core"],
    "options": [
      { "id": "wings", "name": "Wings", "functions": [ { "type": "argon:tooltip", "text": "Winged crest" } ] },
      { "id": "horns", "name": "Horns" }
    ]
  }
]
```

| Key | Description | Required | Fallback |
|---|---|---|---|
| `id` | A name for the option, unique within the button. | Yes | |
| `name` | The name of the choice. | Yes | |
| `functions` | Functions active while the option is chosen. | No | Empty |
| `requires` | Slot IDs that must be filled for the option to be offered. | No | Empty |
| `swatch` | The color of the option's [square](#buttons-that-follow-other-buttons): `"#RRGGBB"`, or the ID of a color component on the item. | No | None |

While the chosen option is not available the first available one is used, and the choice comes back when its slot is filled again. An item that was never clicked, but already carries a choice in the button's `component`, keeps that choice.

The button's own `functions` apply whenever the button is available, and `on`, `off` and `off_functions` are not used. With a `component`, the chosen option's ID is written to that text component, and the component goes back to the item's default when a required slot is emptied.

### Buttons that follow other buttons

`requires_options` on a button maps another option button's ID to a list of its option IDs. The button is only there while every listed button is on one of those options.

```json
{
  "id": "example:crest_metal",
  "title": "Metal",
  "requires_options": { "example:crest": ["horns"] },
  "options": [
    { "id": "gold", "name": "Gold", "swatch": "#E8C15A" },
    { "id": "silver", "name": "Silver", "swatch": "#C9CDD3" }
  ]
}
```

An option button that depends on exactly one other button has no dial of its own. It is a small square on that button's icon, filled with the chosen option's `swatch`: clicking it steps to the next choice and right-clicking steps back. A dial holds up to two squares, and only a button with no `requires_options` of its own can carry them. Any other dependent button gets a normal dial.

## Color pickers

| Key | Description | Required | Fallback |
|---|---|---|---|
| `id` | A unique name for the picker. | Yes | |
| `title` | The name shown above the sliders when there are several pickers. | Yes | |
| `component` | The data component the color is written to. It has to accept a number, or be `minecraft:dyed_color`. | Yes | |
| `requires` | Slot IDs that must be filled for the picker to appear. Emptying one removes the color. | No | Empty |
| `requires_options` | Option buttons that have to be on certain choices for the picker to show, the same as on buttons. While it is hidden the item goes back to its normal color so matching items still stack. | No | Empty |

The player picks a color with the red, green and blue sliders or types a hex code. The Default button puts every color on the item back to how it came.

## Functions that work here

Customize files can use `argon:set_component`, `argon:copy_component`, `argon:item_id_to_component`, `argon:add_power`, `argon:attribute_modifier` and `argon:tooltip`. The capacity, number and custom value effects only work on [modules](modules.md), and a file that uses one in a slot is rejected with an error in the log.

## Reading slots in a power

Powers added by `argon:add_power` need nothing else. For your own powers, two conditions check an item's slots and buttons:

```json
"state": {
  "enabling": {
    "type": "argon:has_tech_slot_item",
    "slot": "mainhand",
    "tech_slot": "example:core",
    "items": "minecraft:netherite_ingot"
  }
}
```

```json
"state": { "enabling": { "type": "argon:tech_toggle", "slot": "mainhand", "toggle": "example:overdrive" } }
```

For an option button, add `option` to check which one is chosen:

```json
"state": {
  "enabling": {
    "type": "argon:tech_toggle",
    "slot": "mainhand",
    "toggle": "example:crest",
    "option": "wings"
  }
}
```

See [Conditions](../../reference/conditions.md) for every setting.

## Several files for one item

Files that match the same item are **merged**, so an add-on can give another pack's item a new slot without copying its file.

- Files are applied in order of `priority`, then by file name.
- A slot, button or color picker with the same `id` as an earlier one replaces it.
- `replace: true` discards everything applied before that file.

## Good to know

- Customization files reload with `/reload`. An item that already has parts in it picks up a changed file the next time something on it is changed at a Tech Table.
- Inserted items are saved on the base item, so they travel with it.
- When a function stops applying, the components it set go back to the item's default. Attribute bonuses from other sources are left alone.
- Do not let two sources manage the same component on one item, because the one worked out last wins.
