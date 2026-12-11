# ES3 Studio User Guide

ES3 Studio is a browser-based editor for `lane3d.ex`, the extension file of **Extra-Slide v3 (ES3)**, a Slide skin for Malody V.
You place air notes, traces, camera moves and screen effects on a beat timeline while watching a 3D preview that looks the same as the game.

![The ES3 Studio screen](../images/en/overview.png)

## Requirements

| Item    | Details                                                                                                              |
| ------- | -------------------------------------------------------------------------------------------------------------------- |
| Device  | A computer (Windows / macOS / Linux) is recommended. On Android phones and tablets you can open, view, edit and save |
| Browser | **Chrome or Edge (recommended)**. In other browsers, saving works as a download                                      |
| Chart   | A Malody V **Slide** chart with **Free Mode on** (the switch in the chart editor). You open the whole song folder    |
| Game    | To check your work in the game, select Extra-Slide v3 as the skin                                                    |

Nothing to install: just open the page. You can also install it as an app from the browser menu. Your charts and files are never uploaded; everything runs on your computer.

## Getting started

If you only have a song and no chart yet, see [Your first chart](quickstart.md).

1. Click **Open chart folder** (in the middle or at the top left) and choose the song folder that contains the chart (`.mc`) → [Open and save](open-save.md)
2. Place elements on the timeline on the left and adjust values in Properties at the bottom right → [Timeline](timeline.md) / [Properties and elements](properties.md)
3. Check how it looks in the game with the preview at the top right and playback (Space)
4. Press **Ctrl+S** (or use the **Save** menu) to write `<chart name>_lane3d.ex` into the chart folder. Open the chart in the game to see it (when you opened a `.mcz` and in some other cases it is saved in the browser instead; export it from the Save menu → [Open and save](open-save.md))

## The screen

| Area                                        | What it shows                                                                                                     |
| ------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| Toolbar (top)                               | Open, save, playback, time and music volume; tap sound, beat snap, X snap; language, full screen, theme and help  |
| Left: timeline                              | Time flows from bottom to top. Place elements in the Floor, Air, Trace, Camera and FX tracks                      |
| Top right: preview                          | A 3D view that runs the skin's own script. The chart's background image is shown too                              |
| Bottom right: properties                    | Timing and values of the selected element                                                                         |
| Bottom: load results / problems / lane3d.ex | Results of loading (warnings and rejected lines), problems in the floor notes, and the content that will be saved |

Drag the gaps between panels to resize them.

The Help (?) menu opens this guide, the release notes and the licenses. The release notes also appear the first time you open a new version.

## Without a network connection

Once you have opened it, it also opens without a network connection (this guide too).
When a new version is out, it is downloaded in the background when you open the page, and is used **the next time you open it after closing every tab (and the installed app)**.

If it stays on the old version, close every ES3 Studio tab and the app, then open it again.
If that does not help, clear this site's data in the browser settings (charts saved in the browser are deleted too, so export them first).

## Pages

- [Your first chart](quickstart.md) — from a song to a chart you play in the game
- [Open and save](open-save.md) — opening a chart folder, which files are read, how to save
- [Timeline](timeline.md) — placing and moving elements, snapping, playback, keyboard shortcuts
- [Properties and elements](properties.md) — editing values and the kinds of elements
- [Chart info (Meta)](meta.md) — title, difficulty, Free Mode, background image and more
- [Scroll](flow.md) — per note group speed (hs, timinggroup)

[Licenses (included software and fonts)](../../THIRD_PARTY_LICENSES.txt)
