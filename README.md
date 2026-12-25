# S4URABH.FX Toolkit for After Effects

A free, lightweight ScriptUI panel for Adobe After Effects, made for fast
social-media and motion-design editing. One click for the comp sizes, layer
fits and reel-safe guides you set up again and again.

Made by Saurabh ([@s4urabh.fx](https://www.instagram.com/s4urabh.fx)) —
3D artist and editor. No plugins, no credits, no internet needed: it is a
single `.jsx` script that runs inside After Effects.

## Features

### New comp
- **Reel 1080 × 1920** (30 fps, 30 s) — vertical comp for Instagram Reels
- **YouTube 1920 × 1080** (30 fps) — horizontal 16:9 comp
- **Square 1080 × 1080** (30 fps) — square comp for feed posts

### Selected layers
- **Fit to comp (Fill / crop)** — scale selected layers to fill the whole
  comp, centred (edges may crop)
- **Fit to comp (Fit / no crop)** — scale selected layers to fit inside the
  comp, centred (nothing crops)
- **Centre in comp** — move selected layers to the exact centre

### Add
- **Centred text layer** — new text layer with a centred anchor point, so
  scaling and rotation stay centred
- **Adjustment layer** — full-comp adjustment layer on top of the stack
- **Reel safe-area guides** — a red guide layer showing where the Instagram
  Reels UI (profile/title at the top, caption/buttons at the bottom,
  like/comment/share rail on the right) covers your video. It is a guide
  layer, so it never renders
- **Markers every X seconds** — beat markers across the whole comp at any
  interval you enter (for example every 0.5 s for music cuts)

### Comp
- **Duplicate as next version (_v02)** — duplicate the active comp and bump
  the version number automatically (`Edit_v02` → `Edit_v03`, …)
- **Add comp to Render Queue** — queue the active comp for rendering

Every action is wrapped in an undo group, so `Ctrl+Z` / `Cmd+Z` undoes it
cleanly.

## Installation

### Option A — permanent panel (recommended)

1. Download `Muse_Toolkit.jsx` from this repository.
2. Copy it into the ScriptUI Panels folder:
   - **Windows:**
     `C:\Program Files\Adobe\Adobe After Effects [year]\Support Files\Scripts\ScriptUI Panels\`
   - **Mac:**
     `/Applications/Adobe After Effects [year]/Scripts/ScriptUI Panels/`
3. Restart After Effects.
4. Open the panel from the **Window** menu → **Muse_Toolkit.jsx**.
   Dock it anywhere you like; it stays there every time you open After Effects.

> Per-user alternative (no admin rights needed):
> **Windows:** `%AppData%\Adobe\After Effects\[version]\Scripts\ScriptUI Panels\`
> **Mac:** `~/Library/Preferences/Adobe/After Effects/[version]/Scripts/ScriptUI Panels/`

### Option B — run it once

In After Effects: **File → Scripts → Run Script File…** and choose
`Muse_Toolkit.jsx`. The panel opens as a floating window for that session.

### One setting to enable

**Preferences → Scripting & Expressions →** tick
**"Allow Scripts to Write Files and Access Network"**.

## How to use

1. Open or create a composition (or use a **New comp** button).
2. Select the layer(s) you want to work on.
3. Click the button you need — fit, centre, add guides, markers, etc.

Notes:
- Layer buttons need an active comp and at least one selected layer;
  the panel tells you if something is missing.
- The reel safe-area guides are scaled from a 1080×1920 reference, so they
  also work in other vertical comp sizes.
- "Duplicate as next version" renames only the copy; your original comp is
  untouched.

## Requirements

- Adobe After Effects (ScriptUI / ExtendScript — works on recent versions,
  Windows and Mac)
- Nothing else. No internet, no account, no licence key.

## Licence

Free to use and share. If you improve it, a credit to
[@s4urabh.fx](https://www.instagram.com/s4urabh.fx) is appreciated.
