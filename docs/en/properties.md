# Properties and elements

[← Back to the guide](index.md)

## Properties

![Properties (AirSlide)](../images/en/inspector-airslide.png)

Select an element on the timeline to edit its values in Properties at the bottom right. Notes can also be edited in the [popup](timeline.md#note-popup) on the timeline.

The top row shows the kind and the time, with buttons on the right: move the playhead here, previous / next element (in the same column), duplicate (Ctrl+D) and delete.

### Typing values

Click any field to type in it. Enter applies and moves to the next field, Esc cancels. F2 moves to the Starts field.

- **↑ ↓ or the mouse wheel** (while in a field) change the value by one step, more with Shift. You can also drag a label left or right
- **Math**: type expressions such as `224/2` or `(64+32)*2`
- **From the current value**: `+8`, `*2` and `/2` apply to the current value. In fields that cannot be negative (x, width and so on), `-8` also subtracts
- Values outside the range are clamped. If a loaded value is outside the format's range, the field gets a yellow border (the tooltip tells why)
- For items with a default, the label is brighter when the value has been changed. Double-click the label to reset it

### Timing

- **Starts, Ends, Duration**: shown as **beat:num/den**, as in Malody's chart editor (for example `16:1/2`). A plain number is read as ms. Typing `+1/4` or `-500` shifts from the current time
- Changing Starts moves the element and keeps its length; changing Ends or Duration keeps the start. The end of a Slide is its last point, and changing it stretches the points' beats
- ↑ ↓ move by the beat snap step, Shift by one beat
- Next to it is the game time (seconds and ms). This is what is written to `lane3d.ex`

### Values

x, width and height are **0 to 255** (the same coordinates as floor notes; 64 is about one lane). Start and end values are on one row as "start → end". Camera and screen effects pick the item by name and show the format's range next to the value.

![Properties (Trace)](../images/en/inspector-trace.png)

- **Ease**: 0 linear / 1 ease in / 2 ease out / 3 ease in-out
- **Shape**: straight, reverse and mirror. The **curve shape** presets for Slide and AirSlide are the same as in the popup
- Hover over an ease, shape or preset to see the result drawn faintly on the timeline
- **Points** (Slide): open the list to change each point's beat and x, or remove points one by one with ×
- **Color**: Guide, and the fade, flash and afterimage screen effects. Empty means the default color. wave also has its wavelength
- **Group**: pick from the list (you can also make a new group). The default is group 0. → [Scroll](flow.md)

### Several selected

Only the items they share are shown. A field whose values differ shows the lowest to the highest value faintly. Typing a value sets all of them to it; `+8` and the like apply to each one. Starts shows the earliest time, and changing it shifts all of them together.

The "Reverse time" and mirror buttons in the header flip them all at once. Open "**Numeric transform**" below the table to type the time and X scale (`1/2`, `×2` and so on) and repeats (times, interval, and x offset per repeat). Usually it is quicker to drag the [transform frame](timeline.md#selecting-and-moving-select-mode) in the timeline.

## Kinds of elements

| Kind               | Track  | What it is                                                                                                                                         |
| ------------------ | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| Tap / Wipe         | Floor  | A single floor note. Switch between Tap and Wipe and add a flick direction (← ↑ →) in the properties                                               |
| Slide              | Floor  | A floor band following its points. Add points by clicking in Draw mode; edit or remove them in the points list in Properties                       |
| AirTap             | Air    | A single note on the air judgement line                                                                                                            |
| AirLift            | Air    | A band that moves between the floor and the air judgement line at the same x (up / down). With length 0 it switches at that moment (a right angle) |
| AirSlide           | Air    | A band that moves sideways on the air judgement line                                                                                               |
| Trace              | Trace  | A decorative line without judgement. x and height can change together, so it can go diagonally                                                     |
| Guide              | Trace  | A translucent band on the floor (no judgement). Its position and width can change                                                                  |
| Camera (cam)       | Camera | Tilt, position, distance, roll, zoom and more. After the range it keeps the end value (it does not go back by itself)                              |
| Screen effect (fx) | FX     | Fade, vignette, noise, wave, color shift, flash, shake, glitch and more                                                                            |

For the detailed rules of each element (how to hit them, when warnings appear, and so on), see the [documentation of the Extra-Slide v3 skin](https://m.mugzone.net/store/skin/detail/7674).
The preview and load results in ES3 Studio show the same warnings and rejections as the game.
