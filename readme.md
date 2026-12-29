# Midnight Obsidian

> Deep OLED blacks with sleek cyan and indigo accents for zero-distraction mobile coding.

| Attribute | Value |
| --- | --- |
| **Author** | Independent Creator |
| **Mode** | Dark |
| **Accent** | `#38bdf8` (Vibrant cyan) |
| **Tabs Style** | Pill (40px) |
| **Sidebar** | Floating island · Left |
| **Icons** | Bootstrap Icons |

---

## Visual Preview

```text
┌─────────────────────────────────────────────────────────┐
│ [=] Acode - Midnight Obsidian                           │
├──────────────────────┼──────────────────────────────────┤
│ SIDEBAR (floating-.. │ * main.ts (pill)                 │
│ > src/ [Bootstrap .. │ 1  const accent = "#38bdf8";     │
│   ├─ theme.ts        │ 2  const token = "#38bdf8";      │
│   └─ terminal.ts     │ 3  return render("Dark");        │
│ pos:left | 270px     │ $_ xterm  bg:#090d16             │
├──────────────────────┴──────────────────────────────────┤
│ Quick Tools (36px): Tab  { }  ( )  ;  =  /              │
└─────────────────────────────────────────────────────────┘
```

| Surface Property | Visual Level | Spec |
| --- | --- | --- |
| **Sidebar Opacity** | `█████████░ 92%` | 92% fill |
| **Sidebar Blur** | `████░░░░░░ 40%` | 12px backdrop |
| **Dialogs Opacity** | `█████████░ 90%` | 14px radius |

---

## Color Palette

| Role | Hex | Tone |
| --- | --- | --- |
| Accent | `#38bdf8` | Vibrant cyan |
| Header Background | `#0d1322` | Deep blue |
| Tabs Bar Background | `#0d1322` | Deep blue |
| Active Tab | `#131c31` | Deep blue |
| Sidebar Background | `#0b101d` | Deep blue |
| Editor Canvas | `#090d16` | Deep charcoal |
| Editor Text | `#f8fafc` | Off-white |
| Active Line | `#0f172a` | Deep blue |
| Keywords | `#38bdf8` | Vibrant cyan |
| Strings | `#34d399` | Balanced teal |
| Functions | `#c084fc` | Vibrant violet |
| Numbers | `#fbbf24` | Vibrant amber |
| Variables | `#f472b6` | Vibrant magenta |
| Operators | `#e2e8f0` | Light neutral |
| Types | `#38bdf8` | Vibrant cyan |
| Comments | `#64748b` | Soft blue |

```ts
// Midnight Obsidian — active theme configuration
const theme = {
  mode: 'dark',
  accent: '#38bdf8',
  sidebar: 'floating-island', // left, 270px
  tabs: 'pill', // 40px
  icons: 'Bootstrap Icons',
};
```

---

## Header & Sidebar Toggle

- **Header height:** 48px
- **Icon:** Default Acode menu icon
- **Geometry:** 34px rounded button (18px icon)

## Active Files Bar

- **Style:** Pill
- **Dimensions:** 40px height · 12px text · 12px padding
- **File icons:** Visible
- **Close button:** Visible

## Sidebar Panel

- **Layout:** Floating island (Left, Full height)
- **Dimensions:** 270px width · 14px corner radius
- **Translucency:** 92% opacity · 12px blur
- **Animation:** `spring-pop` (280ms)
- **Overlay:** `both`
- **Icon pack:** Bootstrap Icons (Semantic, 16px)
- **Tree guide lines:** Visible
- **Border:** 1px solid

## Editor & Syntax

- **Typography:** 13px font size · 1.6 line height
- **Syntax rendering:** Clean flat tokens (no glow)

## Terminal

- **Surface:** `#090d16` background · `#f8fafc` text · `#38bdf8` cursor · `#1d365d` selection

| ANSI Slot | Normal | Bright |
| --- | --- | --- |
| Black | `#2a2e36` | `#64748b` |
| Red | `#f87171` | `#fa9090` |
| Green | `#34d399` | `#61ddaf` |
| Yellow | `#fbbf24` | `#fccd54` |
| Blue | `#38bdf8` | `#64ccfa` |
| Magenta | `#c084fc` | `#ce9ffd` |
| Cyan | `#38bdf8` | `#64ccfa` |
| White | `#d2d4d7` | `#fafbfd` |

## Quick Tools Bar

- **Status:** Visible
- **Height:** 36px

## Dialogs & Elevation

- **Dialogs:** 14px corner radius · overlay `both`
- **Dialog border:** 1px solid
- **Dialog translucency:** 90% opacity · 10px blur
- **Elevation:** `floating` shadow applied to sidebar, dialogs
