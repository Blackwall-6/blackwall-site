> Source of truth for Blackwall project branding. Imported 2026-12-05.
> Assets live in `assets/`; the Tailwind token sample is `tailwind.config.sample.js`.

# BLACKWALL Design System & Style Guide
**Version:** 1.0.0  
**Aesthetic:** Cyber-Brutalist, Aggressive Digital Firewall, NetWatch Cybernetics, Glitched Cyberpunk.

---

## 1. Vision & Core Philosophy

The **BLACKWALL** visual identity is inspired by the legendary cyber-barrier from *Cyberpunk 2077*—a violent, high-contrast, security-focused digital wall isolating humanity's network from rogue AI.

### Core Principles:
*   **High Contrast & Threat:** The digital environment is dangerous. Use absolute blacks, dark carbon grays, and razor-sharp, glowing crimson-to-neon red accents.
*   **No Curves, No Softness:** Use 100% hard angles, chamfers (45-degree cuts), square corners, and geometric borders. There is no place for organic curves.
*   **Segmented & Structural:** Leverage brackets, HUD grids, code-scraps, and UI frame indicators to partition information (Segmented Architecture).
*   **Volatile & Digital:** Integrate subtle glitch patterns, scanlines, digital noise, and data overflow effects to suggest a barrier under constant cybernetic strain.

---

## 2. Color Palette (Netwatch Protocol)

Always prioritize deep blacks to ensure your glowing red and high-contrast digital elements pop, maintaining readability.

| Color Role | HEX Code | CSS Variable | Description |
| :--- | :--- | :--- | :--- |
| **Void Black** | `#080808` | `--bg-void` | Background / Main Interface backdrop |
| **Cyber Carbon** | `#121212` | `--bg-card` | Elevate containers, terminal cards, sidebars |
| **Dark Cyber Gray** | `#1E1E1E` | `--border-dark` | Inactive borders, grid overlay lines, inactive status |
| **Blackwall Red** | `#E50914` | `--brand-red` | Accent base, primary interactive border, high alert |
| **Rogue Glitch** | `#FF1F29` | `--brand-neon` | True neon glow, active state hover, critical data, text accents |
| **Digital Ash** | `#8E8E93` | `--text-sub` | Muted descriptions, code inputs, inactive menus |
| **Data White** | `#F2F2F7` | `--text-main` | High-importance UI, active headers |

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

The interfaces must look like militarized cyber-security networks or command terminals. Use grid frameworks and cybernetic frames.

### Border & Corner Treatment (Bracket Framing):
Never use standard border-radius. To create containment:
*   Use corner brackets rather than full boundaries: `[ BACKWALL ]`.
*   Implement custom 45-degree corner clips on hover or interaction:
    ```css
    clip-path: polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px));
    ```

### Modular UI Grids:
Build with heavy modular layouts using UI scanning crosshairs (`+`), cybernetic boundaries, and HUD grid data streams (`010011` overlays).

---

## 5. UI Elements & State Behaviors

### 5.1 The "BW" Connected Monogram (Primary Icon)
*   For small interfaces, task bars, favicons, or app icons, use exclusively the connected **BW** symbol.
*   The "B" and "W" must share a diagonal intersection. Use ultra-heavy, blocky lettering in bright glowing red.

### 5.2 Buttons & Navigation LinkStates:
*   **Idle:** Solid `#121212` with a sharp red border (`#E50914`) and all-caps Monospace text.
*   **Hover / Focused:** Immediate change to `#FF1F29` background or aggressive text color transition, with a flickering glitch effect. No smooth/slow 300ms animations; make it instant, robotic, or with a rapid `.05s` stepping transition.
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