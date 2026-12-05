> Source of truth for Blackwall project branding. Imported 2026-12-05.
> Assets live in `assets/`; the Tailwind token sample is `tailwind.config.sample.js`.

# BLACKWALL Design System & Style Guide
**Version:** 1.1.2
**Aesthetic:** Industrial security interface: aggressive firewall framing, high contrast, controlled signal effects.

---

## 1. Vision & Core Philosophy

The **BLACKWALL** visual identity is built around a digital security barrier: a high-contrast interface that separates a protected network from untrusted traffic, with no soft edges and no decorative noise.

### Core Principles:
*   **High Contrast & Threat:** The digital environment is dangerous. Use absolute blacks, dark carbon grays, and razor-sharp, glowing crimson-to-neon red accents.
*   **No Curves, No Softness:** Use 100% hard angles, chamfers (45-degree cuts), square corners, and geometric borders. There is no place for organic curves.
*   **Segmented & Structural:** Leverage brackets, HUD grids, code-scraps, and UI frame indicators to partition information (Segmented Architecture).
*   **Volatile & Digital:** Integrate subtle glitch patterns, scanlines and signal-noise effects to suggest a barrier under constant load.

---

## 2. Color Palette (Security Protocol)

Always prioritize deep blacks to ensure your glowing red and high-contrast digital elements pop, maintaining readability.

| Color Role | HEX Code | CSS Variable | Description |
| :--- | :--- | :--- | :--- |
| **Void Black** | `#080808` | `--bg` | Background / Main Interface backdrop |
| **Carbon** | `#121212` | `--panel` | Elevated containers, terminal cards, sidebars |
| **Dark Gray** | `#1E1E1E` | `--border` | Inactive borders, grid overlay lines, inactive status |
| **Blackwall Red** | `#E50914` | `--accent` | Accent base, primary interactive border, high alert |
| **Alert Red** | `#FF1F29` | `--warm` | Signal glow, active state hover, critical data, text accents |
| **Digital Ash** | `#8E8E93` | `--faint` | Muted descriptions, code inputs, inactive menus |
| **Data White** | `#F2F2F7` | `--text` | High-importance UI, active headers |
| **Signal Cyan** | `#22D3EE` | `--signal-cyan` | Completed states, informational tabs, secondary accents |
| **Signal Amber** | `#FBBF24` | `--signal-amber` | Active/in-progress states, warnings |
| **Signal Magenta** | `#E879F9` | `--signal-magenta` | Blocked states, secondary card accents |
| **Signal Violet** | `#8B5CF6` | `--signal-violet` | Decorative card accents |
| **Signal Green** | `#4ADE80` | `--signal-green` | Passing states, decorative accents |
| **Signal Red** | `#F87171` | `--signal-red` | Failing states, decorative accents |

### 2.1 Semantic Status Colors

Status is data, not decoration. Every state gets its own hue and a text label in the legend.

| State | Token | Hex | Use |
| :--- | :--- | :--- | :--- |
| **Done** | `--status-done` | `#22D3EE` | Completed tasks and finished stages |
| **Active** | `--status-active` | `#FBBF24` | In-progress tasks and the current stage |
| **Blocked** | `--status-blocked` | `#E879F9` | Blocked work |
| **Queued** | `--status-queued` | `#A1A1AA` | Work that has not started |
| **Pass** | `--status-pass` | `#4ADE80` | Passing gates and CI |
| **Fail** | `--status-fail` | `#F87171` | Failing gates and CI |

**Hard rule:** never reuse a hue for two states in the same view. In particular, `done` and `active` must differ in hue, not just in brightness or gradient. Brand red (`--accent`, `--warm`) is for identity and primary calls to action, not a generic status fill; red is reserved for failure and alert.

Implementation rules:

- Tokens live in `src/styles/base.css`; `tailwind.config.js` exposes them as `status.*` and `signal.*`.
- Components use `var(--status-*)` for state and `var(--signal-*)` for non-semantic accents. Do not hardcode state hex values in components.
- Non-semantic decoration (feature cards, FAQ rows, footer links) cycles the signal palette; it must not imply a state.
- Every filled bar or swatch has a legend label. Never rely on colour alone.
- Contrast: status colours must reach **4.5:1** against `--panel` and **3:1** against the bar track. `npm run verify` calculates both ratios.
- Adding a state means adding a token, a legend entry, a contrast check and a distinct-colour check in `npm run verify`.

---

## 3. Typography

Fonts must feel militarized, machine-generated, or industrial. Use only sharp, highly visible typefaces.

### Font Hierarchy:
*   **Display & Headers (Headline H1/H2/H3):** Use Stencil, Industrial block caps, or heavy geometric sans-serif (e.g., *Orbitron*, *Share Tech*, *Teko*, or standard *Impact/Arial Black* if fallback needed).
    *   *Rules:* Always UPPERCASE. Extra letter spacing (`letter-spacing: 0.1em`). Add glitch text shadow or high-intensity borders if using large fonts.
*   **Subheads & Interface Elements (H4/H5/Utility):** All-caps Monospace (e.g., *JetBrains Mono*, *Fira Code*, *Share Tech Mono*).
*   **Body & Standard Code:** Monospace (`Courier New`, `JetBrains Mono`, `Consolas`). Always flat and compact.

---

## 4. UI Layout & HUD Architecture

The interfaces must look like security operations consoles or command terminals. Use grid frameworks and structural frames.

### Border & Corner Treatment (Bracket Framing):
Never use standard border-radius. To create containment:
*   Use corner brackets rather than full boundaries: `[ BACKWALL ]`.
*   Implement custom 45-degree corner clips on hover or interaction:
    ```css
    clip-path: polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px));
    ```

### Modular UI Grids:
Build with heavy modular layouts using UI scanning crosshairs (`+`), structural boundaries, and HUD grid data streams (`010011` overlays).

---

## 5. UI Elements & State Behaviors

### 5.1 The "BW" Connected Monogram (Primary Icon)
*   For small interfaces, task bars, favicons, or app icons, use exclusively the connected **BW** symbol.
*   The "B" and "W" must share a diagonal intersection. Use ultra-heavy, blocky lettering in bright glowing red.

### 5.2 Buttons & Navigation LinkStates:
*   **Idle:** Solid `#121212` with a sharp red border (`#E50914`) and all-caps Monospace text.
*   **Hover / Focused:** Immediate change to `#FF1F29` background or aggressive text color transition, with a flickering glitch effect. No smooth/slow 300ms animations; make it instant, robotic, or with a rapid `.05s` stepping transition.
*   **Selected/informational:** Cyan. **In progress:** Amber. **Blocked:** Magenta. Red remains the primary CTA and failure colour.
*   **Active (Click):** Scale 98%, intense glitch animation, and data distortion overlays.

### 5.3 Glitch & Scanline FX (Web/Interactives):
Add a subtle animated back overlay using scanlines:
```css
background: linear-gradient(
  rgba(18, 18, 18, 0) 50%, 
  rgba(229, 9, 20, 0.05) 50%
), linear-gradient(
  90deg, 
  rgba(255, 0, 0, 0.03), 
  rgba(0, 0, 0, 0)
);
background-size: 100% 4px, 6px 100%;