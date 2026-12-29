---
title: Actions
---

# Actions

<p class="argon-intro">Actions are things that happen once, for example running inside an action ability or when a beam hits something. These are the actions Argon adds.</p>

<p class="argon-count">4 listed &middot; Argon 1.2.31</p>

### Charge {#argoncharge}

<div class="argon-meta"><span class="argon-meta-label">ID</span><code class="argon-id" title="Click to copy">argon:charge</code></div>

<div class="argon-desc">Dashes forward, flat on land and in any direction in water, damaging and knocking back each entity passed through once. Stops at walls.</div>

=== "Settings"

    <div class="argon-table-wrap"><table class="argon-fields"><thead><tr><th>Key</th><th>Type</th><th>Description</th><th>Required</th><th>Fallback</th></tr></thead><tbody><tr><td><code>distance</code></td><td>Float</td><td>Blocks travelled.</td><td class="argon-center"><span class="argon-yes">&#10003;</span></td><td class="argon-fallback">/</td></tr><tr><td><code>water_distance</code></td><td>Float</td><td>Blocks travelled when started in water. 1 or less uses distance.</td><td class="argon-center"><span class="argon-no">&#10007;</span></td><td class="argon-fallback">1.0</td></tr><tr><td><code>speed</code></td><td>Float</td><td>Blocks per tick.</td><td class="argon-center"><span class="argon-no">&#10007;</span></td><td class="argon-fallback">1.5</td></tr><tr><td><code>damage</code></td><td>Float</td><td>Damage to each entity hit.</td><td class="argon-center"><span class="argon-no">&#10007;</span></td><td class="argon-fallback">6.0</td></tr><tr><td><code>water_damage</code></td><td>Float</td><td>Damage when started in water. 0 uses damage.</td><td class="argon-center"><span class="argon-no">&#10007;</span></td><td class="argon-fallback">0.0</td></tr><tr><td><code>knockback</code></td><td>Float</td><td>Knockback strength.</td><td class="argon-center"><span class="argon-no">&#10007;</span></td><td class="argon-fallback">1.0</td></tr><tr><td><code>upward_knockback</code></td><td>Float</td><td>Upward push on hit entities.</td><td class="argon-center"><span class="argon-no">&#10007;</span></td><td class="argon-fallback">0.3</td></tr><tr><td><code>inflation</code></td><td>Float</td><td>How far around the user entities are hit, in blocks.</td><td class="argon-center"><span class="argon-no">&#10007;</span></td><td class="argon-fallback">0.6</td></tr><tr><td><code>affect_players</code></td><td>Boolean</td><td>Whether players can be hit.</td><td class="argon-center"><span class="argon-no">&#10007;</span></td><td class="argon-fallback">true</td></tr><tr><td><code>wall_damage</code></td><td>Float</td><td>Extra damage once to an entity the charge shoves into a solid block.</td><td class="argon-center"><span class="argon-no">&#10007;</span></td><td class="argon-fallback">0.0</td></tr><tr><td><code>stop_out_of_water</code></td><td>Boolean</td><td>If true, a charge started in water stops once it leaves the water.</td><td class="argon-center"><span class="argon-no">&#10007;</span></td><td class="argon-fallback">false</td></tr></tbody></table></div>

=== "Example"

    ```json
    {
      "type": "argon:charge",
      "distance": 12,
      "water_distance": 24,
      "damage": 12,
      "water_damage": 16,
      "wall_damage": 4
    }
    ```

---

### Directional Leap {#argondirectional_leap}

<div class="argon-meta"><span class="argon-meta-label">ID</span><code class="argon-id" title="Click to copy">argon:directional_leap</code></div>

<div class="argon-desc">Like palladium:leap, but sets the velocity from your look direction instead of adding to it, so the leap always goes where you aim.</div>

=== "Settings"

    <div class="argon-table-wrap"><table class="argon-fields"><thead><tr><th>Key</th><th>Type</th><th>Description</th><th>Required</th><th>Fallback</th></tr></thead><tbody><tr><td><code>velocity_modifier</code></td><td>Float</td><td>The multiplier applied to the look direction, when horizontal_velocity is not set.</td><td class="argon-center"><span class="argon-no">&#10007;</span></td><td class="argon-fallback">1.0</td></tr><tr><td><code>horizontal_velocity</code></td><td>Float</td><td>If set, leaps with this forward speed and an upward speed taken from how far up you look.</td><td class="argon-center"><span class="argon-no">&#10007;</span></td><td class="argon-fallback">/</td></tr><tr><td><code>min_vertical</code></td><td>Float</td><td>The least upward speed when horizontal_velocity is set.</td><td class="argon-center"><span class="argon-no">&#10007;</span></td><td class="argon-fallback">0.5</td></tr><tr><td><code>max_vertical</code></td><td>Float</td><td>The most upward speed when horizontal_velocity is set.</td><td class="argon-center"><span class="argon-no">&#10007;</span></td><td class="argon-fallback">1.25</td></tr><tr><td><code>negate_fall_damage</code></td><td>Boolean</td><td>Whether the landing from this leap deals no fall damage.</td><td class="argon-center"><span class="argon-no">&#10007;</span></td><td class="argon-fallback">false</td></tr><tr><td><code>water_exit</code></td><td>Boolean</td><td>Whether a leap in water keeps its speed, so starting just under the surface clears it at full strength.</td><td class="argon-center"><span class="argon-no">&#10007;</span></td><td class="argon-fallback">false</td></tr></tbody></table></div>

=== "Example"

    ```json
    {
      "type": "argon:directional_leap",
      "velocity_modifier": 2
    }
    ```

---

### Jump {#argonjump}

<div class="argon-meta"><span class="argon-meta-label">ID</span><code class="argon-id" title="Click to copy">argon:jump</code></div>

<div class="argon-desc">Launches the entity straight up like a jump, keeping its sideways movement. A normal jump is about 0.42 and gets roughly 1.25 blocks, 0.8 gets roughly 4.5.</div>

=== "Settings"

    <div class="argon-table-wrap"><table class="argon-fields"><thead><tr><th>Key</th><th>Type</th><th>Description</th><th>Required</th><th>Fallback</th></tr></thead><tbody><tr><td><code>velocity</code></td><td>(Dynamic) Value</td><td>The upward speed, in blocks per tick.</td><td class="argon-center"><span class="argon-yes">&#10003;</span></td><td class="argon-fallback">/</td></tr><tr><td><code>additive</code></td><td>Boolean</td><td>Whether the speed is added to the entity's current vertical speed instead of replacing it.</td><td class="argon-center"><span class="argon-no">&#10007;</span></td><td class="argon-fallback">false</td></tr></tbody></table></div>

=== "Example"

    ```json
    {
      "type": "argon:jump",
      "velocity": 0.8
    }
    ```

---

### Ride {#argonride}

<div class="argon-meta"><span class="argon-meta-label">ID</span><code class="argon-id" title="Click to copy">argon:ride</code></div>

<div class="argon-desc">Mounts the entity you look at, once. "ride_target" makes you ride it, "target_rides_player" puts it on top of you instead (toggled off if triggered again).</div>

=== "Settings"

    <div class="argon-table-wrap"><table class="argon-fields"><thead><tr><th>Key</th><th>Type</th><th>Description</th><th>Required</th><th>Fallback</th></tr></thead><tbody><tr><td><code>mode</code></td><td><code>ride_target</code><br><code>target_rides_player</code></td><td>Which way to mount: "ride_target" (user rides target) or "target_rides_player" (target rides user).</td><td class="argon-center"><span class="argon-yes">&#10003;</span></td><td class="argon-fallback">/</td></tr><tr><td><code>range</code></td><td>Double</td><td>How far away, along the user's line of sight, an entity can be to be targeted.</td><td class="argon-center"><span class="argon-yes">&#10003;</span></td><td class="argon-fallback">/</td></tr></tbody></table></div>

=== "Example"

    ```json
    {
      "type": "argon:ride",
      "mode": "ride_target",
      "range": 8
    }
    ```

---

