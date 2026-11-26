# Timeline

[← Back to the guide](index.md)

![The timeline](../images/en/timeline.png)

Time flows **from bottom to top** (the same direction as the Malody editor). The light blue line is the current position (the playhead).
The playhead stays near the bottom. Scrolling moves the chart, and whatever is at the playhead becomes the current position (also while playing; playback continues from where you stop).
The numbers on the left are bar numbers. Bar lines follow the `measure` line of `lane3d.ex`.

## Tracks

| Track    | What goes there                                                                                                                                       |
| -------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| Bar      | The bar ruler. Drag to move the chart, or click to bring that position to the playhead                                                                |
| Waveform | The waveform of the audio, to place notes on the sound. Click ×1 in the header to change the amplitude (×1, ×2, ×4). Drag or click like the bar ruler |
| Floor    | Floor notes from the chart (`.mc`): Tap, Wipe, Slide and Flick. Colored by note group                                                                 |
| Air      | AirTap, AirSlide, AirLift                                                                                                                             |
| Trace    | Trace (line), Guide (band on the floor)                                                                                                               |
| Camera   | cam. One column per item (angle, roll, zoom, ...). Click ＋ to add a column                                                                           |
| FX       | fx. One column per type (fade, flash, glitch, ...). Click ＋ to add a column                                                                          |

Use **Tracks** at the top right to hide or show tracks.

## The tool bar

![The tool bar](../images/en/timeline-bar.png)

From left to right: **Select / Draw / Erase**, copy, cut, paste, mirror, delete selected, zoom, **Meta** ([chart info](meta.md)), **Scroll** ([Scroll](flow.md)), appearance (gear), and visible tracks.

The gear changes the thickness and opacity of the notes in the timeline (separate from the preview settings) and the height of the playhead.

## Selecting and moving (Select mode)

In **Select** mode (V):

- Click an element to select it, drag to move it
- Drag the **handles** of the selected element to change its width, length, end position, or the height of a trace
- Drag on empty space to box-select. **Shift+click** adds to or removes from the selection
- **Delete** (or Backspace) deletes, **Esc** clears the selection
- When several elements are selected, they move together

## Note popup

![Note popup (AirSlide)](../images/en/quick-edit.png)

When **exactly one** note is selected, a round **Quick settings** button appears next to it. Click it to open a small window, then click a preset to change a value (every change can be undone). While it is open, selecting another note moves the window to that note.

- **Shape** (AirSlide, Trace, Guide): **Straight** (end x = start x), **Reverse** (swap start and end), **Mirror** (left/right)
- **Easing**: click a curve (hover to see its name)
- Depending on the kind: direction (AirLift), type and flick (floor Tap / Wipe), points (floor; the count turns amber above the skin's 384-band limit), height (Trace), opacity (Guide), group (AirTap has only the group)
- **Floor Slide shape**: keeps the head and the last point and rebuilds the points in between. Click “Presets” next to Curve to open them (Mirror works without opening them). **End to end** (straight [removes the points], ease in, ease out, ease in-out) and **Zigzag** (turns at every other point: between the head x and the last point x, both sides of the straight line between the head and the last point, right, left. The row below joins the same peaks and valleys with a **wave**. Set the **Amount** with the slider and pick the **Envelope** [constant, converge, expand]. Right after a zigzag or wave, changing the amount or envelope rebuilds it at once). Points are placed at every **Beat snap** step (every quarter of it for waves). You can also change the beat snap there; changing it rebuilds the shape you just applied. Move the last point and click again to rebuild. The shape you just applied is highlighted (Amount and Envelope are dimmed for shapes that do not use them)

Change the start, length, x and width by dragging on the timeline (or in [Properties](properties.md)).
Close it with **×** or **Esc** (press Esc again to clear the selection). It is hidden while dragging and during playback. Camera and screen effects are edited in Properties.

## Adding (Draw mode)

![Draw mode](../images/en/timeline-draw.png)

Switch to **Draw** (B) and click or drag in a track to add elements.

- In the Floor, Air and Trace tracks, pick the **type** with the small buttons in the header (this also switches to Draw mode)
- **Click** for a single note (Tap, Wipe, Flick, AirTap), **drag** for a range (Slide, AirSlide, Trace, ...). Where you drag up to is the end
- With a floor Slide selected, click a later beat in the floor track to **add a point** there, joined from the last point. You cannot place it at or before the last point's beat (that click clears the selection)
- A selected Slide shows a handle on each point. A point cannot move before the previous point or after the next one. Remove the last point in the properties
- For Camera and FX, click or drag in the column of the item you want
- New notes use the width you changed last

If something is selected, the first click in a track only clears the selection (click again to add; with a floor Slide selected, it adds a point as above).

## Erasing (Erase mode)

In **Erase** (E), click an element (tap it with a finger) to delete it.

- With the mouse, hold the button and drag to delete everything you pass over
- Swiping with a finger scrolls (nothing is deleted)
- One press-and-release is one undo step

## Tool palette (experimental)

Turn on **Tool palette** under the flask (Experimental features) in the top bar, and the tools of the tool bar (Select / Draw / Erase and more) become a tall palette you can move anywhere on the screen (they leave the tool bar).
While a chart is open, the top bar (and the playback bar at the bottom in portrait) is hidden, and you save and open the settings from the palette.

- Drag the grip at the top to move it. It stays where you drop it
- The wrench (Customize tool palette) chooses the buttons. You can also add the floor, air and trace kinds; pressing one switches to Draw mode with that kind. The default is Play, Select, Draw, Erase, Save and Settings
- **Save** opens the same menu as Save in the top bar (save in the browser, download, export as .mcz and more)
- **Settings** has the same contents as “⋯” in the top bar (snapping, hit sound, language, experimental features and more). Select and Settings cannot be removed. You can also add **Open**
- The position and the buttons are remembered separately for the PC layout and the mobile layouts
- In the portrait layout it appears only on the Timeline tab
- To stop using it, turn it off under the flask in Settings, or press “Back to the toolbar” under the wrench

## Snapping

**Beat snap** and **X snap** in the toolbar set the steps for placing and moving.

- **Beat snap**: beat division (1/1 to 1/16)
- **X snap**: how many columns the width is split into (grid count). Pick it with the slider (1–64) or the buttons (4, 8, 16, 32) under ▾. 4 matches the lanes. The vertical lines in the timeline are the grid borders, and the darker ones are lane borders
- The switch on the left turns each on or off. Holding **Alt** bypasses both

## Zoom

**Ctrl+wheel**, or − / ＋ in the tool bar, changes the height of one beat from 25% to 400% (the playhead keeps its position). Click the percentage to reset to 100%.

## Copy, paste, mirror

| Action                  | Key             |
| ----------------------- | --------------- |
| Select all              | Ctrl+A          |
| Copy / cut              | Ctrl+C / Ctrl+X |
| Paste (at the playhead) | Ctrl+V          |
| Mirror horizontally     | H               |

## Playback and preview

![The preview](../images/en/preview.png)

- **Space** plays / pauses, **Home** goes to the start. The toolbar shows the time, beat (beat:num/den) and BPM
- **Playback speed**: the button right of the BPM (1×) slows playback down to 0.2–1×. The slider moves in steps of 0.05, and the buttons below set 0.25, 0.5, 0.75 or 1×. **[** / **]** change it by 0.05. Use it to check fast effects or Multi-Scroll slowly. The song's pitch does not change
- The preview runs the skin's own script, so it looks the same as in the game. Changes appear after a short moment
- **Effects**: the gear at the top left of the preview turns Tap / Hold effects on (off by default)
- **Skin settings**: the same gear changes Note Thickness, Note Opacity, Lane Scale and Lane Angle. They are the same as the skin settings in the game and are not saved to the chart
- **Tap sound**: during playback, a sound plays at the head of floor and air notes (not for traces). Use ▾ to change the volume
- **Metronome**: during playback, a click plays on every beat (higher pitch on the first beat of a measure). It has its own switch and volume (▾), separate from the tap sound. It stays on the beat when the playback speed is lowered

## Keyboard shortcuts

| Key                   | Action                                 |
| --------------------- | -------------------------------------- |
| Space                 | Play / pause                           |
| Home                  | Go to start                            |
| [ / ]                 | Playback speed −0.05 / +0.05           |
| V / B / E             | Select mode / Draw mode / Erase mode   |
| Delete, Backspace     | Delete the selected elements           |
| Esc                   | Clear the selection                    |
| Ctrl+A / C / X / V    | Select all / copy / cut / paste        |
| Ctrl+Z / Ctrl+Y       | Undo / redo (Ctrl+Shift+Z also redoes) |
| H                     | Mirror horizontally                    |
| Alt (hold)            | Bypass snapping                        |
| Ctrl+wheel            | Zoom                                   |
| Ctrl+S / Ctrl+Shift+S | Save / save as download                |

While you are typing in a text field, only the save shortcuts work.
