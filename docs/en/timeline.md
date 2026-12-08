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

The gear (timeline settings) changes the thickness and opacity of the notes in the timeline (separate from the preview settings), the height of the playhead, Slide editing (Freehand, Bezier), and whether to show the transform frame.

## Selecting and moving (Select mode)

In **Select** mode (V):

- Click an element to select it, drag to move it
- Drag the **handles** of the selected element to change its width, length, end position, or the height of a trace
- Drag on empty space to box-select. **Shift+click** adds to or removes from the selection
- **Delete** (or Backspace) deletes, **Esc** clears the selection
- When several elements are selected, they move together
- **Ctrl+drag** makes a copy of the selection and moves the copy (the original stays). After that, **Ctrl+D** places a copy with the same offset
- **Transform frame**: a dotted frame appears around the selection in each track. Drag the top or bottom edge to stretch time, the left or right edge to stretch horizontally, a corner for both (the opposite edge stays put). Dragging past the opposite edge flips it (reversed in time, or mirrored). It snaps to round ratios; hold Alt to stop snapping. **Esc** goes back to before the drag. Turn the frame off with "Transform frame" in the timeline settings. For exact numbers, use the [properties](properties.md#several-selected)

## Note popup

![Note popup (AirSlide)](../images/en/quick-edit.png)

When **exactly one** note is selected, a round **Quick settings** button appears next to it. Click it to open a small window, then click a preset to change a value (every change can be undone). While it is open, selecting another note moves the window to that note.

- **Shape** (AirSlide, Trace, Guide): **Straight** (end x = start x), **Reverse** (swap start and end), **Mirror** (left/right)
- **Easing**: click a curve (hover to see its name)
- Depending on the kind: direction (AirLift), type and flick (floor Tap / Wipe), points (floor; the count turns amber above the skin's 384-band limit), height (Trace), opacity (Guide), group (AirTap has only the group)
- **Floor Slide shape**: keeps the head and the last point and rebuilds the points in between. Click “Presets” next to Curve to open them (Mirror and **Resample** work without opening them. Resample traces the current shape and re-places the points at every beat snap step). **End to end** (straight [removes the points], ease in, ease out, ease in-out) and **Zigzag** (turns at every other point: between the head x and the last point x, both sides of the straight line between the head and the last point, right, left. The row below joins the same peaks and valleys with a **wave**. Set the **Amount** with the slider and pick the **Envelope** [constant, converge, expand]. Right after a zigzag or wave, changing the amount or envelope rebuilds it at once). Points are placed at every **Beat snap** step (every quarter of it for waves). You can also change the beat snap there; changing it rebuilds the shape you just applied. Move the last point and click again to rebuild. The shape you just applied is highlighted (Amount and Envelope are dimmed for shapes that do not use them)
- **AirSlide shape**: the same samples as the floor Slide keep the start and end and rebuild what is in between (End to end turns it back into one). Zigzags and waves become several AirSlides joined in time and position. Samples that would create segments beyond the skin guideline (at least 1/8 beat each, at most 2 lanes per beat) change color

Change the start, length, x and width by dragging on the timeline (or in [Properties](properties.md)).
Close it with **×** or **Esc** (press Esc again to clear the selection). It is hidden while dragging and during playback. Camera and screen effects are edited in Properties.

## Adding (Draw mode)

![Draw mode](../images/en/timeline-draw.png)

Switch to **Draw** (B) and click or drag in a track to add elements.

- In the Floor, Air and Trace tracks, pick the **type** with the small buttons in the header (this also switches to Draw mode)
- **Click** for a single note (Tap, Wipe, Flick, AirTap), **drag** for a range (Slide, AirSlide, Trace, ...). Where you drag up to is the end
- With a floor Slide selected, click a later beat in the floor track to **add a point** there, joined from the last point. You cannot place it at or before the last point's beat (that click clears the selection)
- A selected Slide shows a handle on each point. A point cannot move before the previous point or after the next one. Remove points in the points list in Properties
- Under **Slide editing** in the timeline settings (the gear on the tool bar) you can turn on two tools (both off at first)
  - **Freehand**: drag to draw a Slide, and a point is placed where you traced at each beat-snap step
  - **Bezier**: select one Slide and diamond **control points** appear on the line from the head to the last point. Drag them sideways or up and down to bend the Slide along a Bezier curve (guide lines run head → control points → last point). Choose 1 to 4 control points. A Slide that already has points (a zigzag, for example) keeps its shape while it bends
- AirSlides whose end and next start share the same beat and x (and the same width and group) are **shown as a group**. A click selects them together; click again to select one of them. While selected together, moving, shape samples and handles act on the whole (a joint handle moves the two AirSlides on both sides). Move one away so they no longer join, and they become separate again
- With an AirSlide selected, click a later beat in the air track to add an AirSlide from its end to there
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

| Action                   | Key             |
| ------------------------ | --------------- |
| Select all               | Ctrl+A          |
| Copy / cut               | Ctrl+C / Ctrl+X |
| Paste (at the playhead)  | Ctrl+V          |
| Mirror horizontally      | H               |
| Split Slides into Wipes  | S               |
| Merge Wipes into a Slide | M               |

**Split** places a Wipe at the head and at each point of a Slide. **Merge** joins the selected Wipes in beat order into one Slide headed by the earliest one (other notes are left as they are). You can also use Split in the Points row, the property panel when several notes are selected, and the tool palette.

## Playback and preview

![The preview](../images/en/preview.png)

- **Space** plays / pauses, **Home** goes to the start. The toolbar shows the time, beat (beat:num/den) and BPM
- **Playback speed**: the button right of the BPM (1×) slows playback down to 0.2–1×. The slider moves in steps of 0.05, and the buttons below set 0.25, 0.5, 0.75 or 1×. **[** / **]** change it by 0.05. Use it to check fast effects or Multi-Scroll slowly. The song's pitch does not change
- The preview runs the skin's own script, so it looks the same as in the game. Changes appear after a short moment
- **Full screen**: the button at the top right of the preview (F) shows only the preview, filling the screen. Press it again, or press **Esc**, to go back. While in full screen, use the play button at the top left (Space) to play. On phones, the address bar is hidden too where the browser supports it
- **Effects**: the gear at the top left of the preview turns Tap / Hold effects on (off by default)
- **Skin settings**: the same gear changes Note Thickness, Note Opacity, Lane Scale and Lane Angle. They are the same as the skin settings in the game and are not saved to the chart
- **Music volume**: the speaker button left of the playback speed changes the volume of the song or mutes only the song. The tap sound and the metronome do not change. The volume is also used when exporting a video
- **Tap sound**: during playback, a sound plays at the head of floor and air notes (not for traces). Use ▾ to choose the sound (Type1–Type6) and the volume
- **Metronome**: during playback, a click plays on every beat (higher pitch on the first beat of a measure). It has its own switch and volume (▾), separate from the tap sound. It stays on the beat when the playback speed is lowered

## Editing in 3D

Press **Edit in 3D** at the top left of the preview to place, select, move and erase elements right on the preview. Press it again (×) to go back. The first time, a short guide appears.

![Editing in 3D](../images/en/edit3d.png)

- The bar at the top has **Select / Draw / Erase**, undo / redo, what to place (floor Tap, Wipe, Slide, flick; air AirTap, AirSlide, AirLift; Trace, Guide; keys 1–9) and view settings. When the bar is narrow, what to place and the view settings move into menus
- It works like the timeline. Press to place, drag to stretch, and keep placing. Grab a selected element to move it, and drag its handles to change width, length or points. **Ctrl+drag** duplicates; **Shift+drag** moves only along time (beat) or only sideways (x). **Esc** goes back to before the drag
- Before you place, a label next to the cursor says what will happen (beat and x, add a point, connect, and so on). Air elements are placed at the height of the air judgment line
- Draw a **Trace** point by point. Selecting it raises an upright panel: use the wheel to set the beat and click to set x and height. The timeline shows the panel's beat as a yellow line. Keep clicking to connect more points. **Esc** or right-click (**Finish line** on touch) ends the line. Height snaps in steps of 32 (Alt: no snapping), and points also snap to the ends of other Traces. Shift keeps the x of the previous point
- To move a point, wheel back to its beat and drag it (on touch, hold briefly first). On a selected Trace, drag **●** on the line for x and height, or **○** on the floor for the beat. Connected points move together (**Ctrl**: detach and move just one)
- **Time**: wheel or ↑↓ moves one beat-snap step (Shift for finer steps), PageUp / PageDown one bar. ← → moves the selection sideways
- **View**: helper grid (G; beat and bar lines and the X grid), camera (C; at first an editing camera with camera effects off, press for the in-game camera), visible length (− / =, Ctrl+wheel)
- You can also edit in **full screen** (F). **Esc** goes back when nothing is selected. The button next to a selected note opens its quick settings
- **Touch**: swipe with one finger to move in time. Tap to select or place; hold a selected element briefly, then drag to move it. Long-press for box selection (in Draw mode, long-press and drag to stretch; in Erase mode, swipe to erase). A second finger cancels the current action
- During playback you can only watch

## Keyboard shortcuts

| Key                   | Action                                             |
| --------------------- | -------------------------------------------------- |
| Space                 | Play / pause                                       |
| Home                  | Go to start                                        |
| [ / ]                 | Playback speed −0.05 / +0.05                       |
| V / B / E             | Select mode / Draw mode / Erase mode               |
| Delete, Backspace     | Delete the selected elements                       |
| Esc                   | Clear the selection                                |
| Ctrl+A / C / X / V    | Select all / copy / cut / paste                    |
| Ctrl+Z / Ctrl+Y       | Undo / redo (Ctrl+Shift+Z also redoes)             |
| H                     | Mirror horizontally                                |
| S / M                 | Split Slides into Wipes / Merge Wipes into a Slide |
| Alt (hold)            | Bypass snapping                                    |
| Ctrl+drag             | Move a copy of the selection                       |
| Ctrl+D                | Duplicate                                          |
| Ctrl+wheel            | Zoom                                               |
| Ctrl+S / Ctrl+Shift+S | Save / save as download                            |

While you are typing in a text field, only the save shortcuts work.
