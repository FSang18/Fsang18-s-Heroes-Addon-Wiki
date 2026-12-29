---
title: Hiding Armor Under Render Layers
menu_title: Armor Hiding
blurb: Let a render layer such as a jacket cover the armor beneath it.
---

# Hiding Armor Under Render Layers

Argon adds two settings to **every** render layer, Palladium's own included. They are for layers that sit over a suit or armor, such as a jacket or a hood, so that what is underneath does not poke through.

## hide_armor_slots

One equipment slot or a list of them (`head`, `chest`, `legs`, `feet` and the others). While the layer is visible:

- vanilla armor in those slots is hidden,
- other render layers for those slots lose their outer shell, matched by model layer names ending in `helmet`, `chestplate`, `leggings` or `boots`,
- with `head`, the hat layer of the player's skin is also hidden where this layer covers it.

```json
{
  "type": "palladium:render_layer",
  "model_layer": "palladium:player#tight_suit_chestplate",
  "texture": "mypack:textures/models/jacket.png",
  "hide_armor_slots": ["chest"]
}
```

When two pieces should be hidden, list both slots. A layer only cuts into the slots in its own `hide_armor_slots`, so a hood set to `head` never clears pixels from a chestplate.

## hide_armor_overlap

Used with `hide_armor_slots`. Instead of removing the whole outer shell, only the pixels this layer covers are cleared.

```json
{
  "type": "palladium:render_layer",
  "model_layer": "palladium:player#tight_suit_chestplate",
  "texture": "mypack:textures/models/jacket.png",
  "hide_armor_slots": ["chest"],
  "hide_armor_overlap": {
    "shell": "both",
    "inner_covers_outer": true
  }
}
```

| Key | Description | Required | Fallback |
|---|---|---|---|
| `shell` | Which shell of the covered armor layers is cleared: `inner`, `outer` or `both`. | No | `outer` |
| `texture` | A texture whose painted pixels count as covering. | No | This layer's texture |
| `min_alpha` | How opaque a pixel has to be to count as covering, from 0 to 1. `0` counts any painted pixel. | No | `0` |
| `inner_covers_outer` | Also clears an outer shell pixel where only the inner shell of the covering texture is painted. | No | `false` |
