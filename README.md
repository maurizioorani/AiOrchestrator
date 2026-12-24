<p align="center">
  <img src="assets/aiorchestrator_logo.png" alt="AI MIDI Orchestrator logo" width="110" />
</p>

<h1 align="center">AI MIDI Orchestrator 1.6.1</h1>

<p align="center">
  <strong>A local AI arranging studio for Windows — built to spark musical ideas, not loops.</strong><br/>
  Pick a genre, mood, or your own chords and melody, and hear four genuinely different multi-track arrangements come to life in seconds.
</p>

<p align="center">
  <a href="https://maurizioorani.github.io/AiOrchestrator/"><img alt="Audio Demos & Website" height="28" src="https://img.shields.io/badge/Website%20%26%20Demos-Listen%20Live-14B8A6?style=for-the-badge" /></a>
  &nbsp;
  <a href="https://github.com/maurizioorani/AiOrchestrator/releases/latest"><img alt="Download for Windows" height="28" src="https://img.shields.io/badge/Download-v1.6.1%20·%20Windows%2010%20%7C%2011-0078D6?style=for-the-badge" /></a>
  &nbsp;
  <img alt="Engine" height="28" src="https://img.shields.io/badge/Engine-Native%20C%2B%2B%20%2B%20CUDA-16A34A?style=for-the-badge" />
  &nbsp;
  <img alt="Status" height="28" src="https://img.shields.io/badge/100%25%20Local-No%20Cloud%20·%20No%20Subscription-D97706?style=for-the-badge" />
</p>

<p align="center">
  <img src="assets/readme_main_15.png" alt="AI MIDI Orchestrator main window" width="96%" />
</p>

---

## Why it exists

AI MIDI Orchestrator is an **AI orchestration experiment** designed to be a **source of ideas**, not a replacement for musicians, arrangers, or your own creativity.

Think of it as a session band that never gets tired of saying *"what if we tried this?"*. Use it to:

- hear how your chord progression or melody sounds with a full band or orchestra;
- discover a groove, bass line, voicing, or counter-melody you hadn't thought of;
- get past a blank page and sketch complete song forms in seconds;
- study how instruments interact across genres, then drag the MIDI straight into your DAW and make it yours.

---

## What you get

- **Four takes, four bands.** Every generation gives you four complete multi-track arrangements that differ in instruments, groove, shape and character.
- **Ten genres, 55+ moods.** Pop, Rock, Funk / Soul, Jazz, Blues, Electronic / House, Cinematic / Film, Ambient, Hip-Hop / Rap and R&B / Neo-Soul, each with its own harmony, grooves and instruments, in 4/4, 3/4 and 6/8.
- **Songs with a theme.** In Pop, Rock and Cinematic a tune returns through the song and gives it a recognizable imprint, with a second voice and an octave double on separate tracks. It is not meant to write your melody: take it as a starting point for your own.
- **Players with a touch.** Pianists, a drummer in Rock and Funk, strummed and picked guitars, horn sections with real riffs, strings that sing a true countermelody.
- **Arrangements that breathe.** Instruments enter and leave, the band stops before a chorus, fills lead back in and endings settle.
- **Your chords, your melody.** Write the progression yourself, import a melody, or let the app propose both.
- **Everything stays editable.** Lock the parts you love and regenerate the rest, mix parts from different takes, rewrite four bars, draw notes and controllers in the piano roll.
- **Straight into your DAW.** Drag the MIDI, export all the takes with one click and ready-to-use file names, or stream live through the VST3 plugin.
- **Private and offline.** Everything runs on your PC: no cloud, no account, no subscription.

---

## Inside the Studio

### Main Studio Window

<p align="center">
  <img src="assets/readme_main_15.png" alt="Main window" width="94%" />
</p>

Everything you need to go from a blank idea to a multi-track arrangement is laid out in one view:

- **Song Controls & Rotary Knobs:** Choose from curated genres (*Pop, Rock, Funk / Soul, Jazz, Blues, Electronic / House, Cinematic / Film, Ambient, Hip-Hop / Rap, R&B / Neo-Soul*), 55+ moods/feels, 8 scales (including *Lydian*), and song lengths from 4 to 128 bars. Dial in **Melodic Density**, **Key** (interactive Circle of Fifths), **Creativity** (from studio-safe to bold runs), and **Harmony** (from clean triads to rich extensions & passing chords). Double-click any knob readout to type an exact value.
- **Two Clear Composition Workflows (`GENERATE SONG` / `REGENERATE` vs `+ SINGLE INSTRUMENT`):** Press **`GENERATE SONG`** (emerald) to compose four complete multi-track takes (`T1`–`T4`) at once using the checked **`INSTRUMENTS FOR GENERATE SONG`**, or click **`+ SINGLE INSTRUMENT`** (cyan) right beside it to compose one instrument at a time with your chosen articulation — even starting from a blank project following your **Edit chords…** progression. Lock any track (`🔒`) you love and `GENERATE SONG` automatically turns into amber **`REGENERATE`**, orchestrating 4 full-band takes around your locked parts. Use **Compare A/B** (`F5`–`F8`) to switch takes seamlessly on the exact same beat.
- **Multi-Track Mixer, Per-Track Delete & Live Editing:** Each track lane lets you swap GM instruments/drum kits, adjust perceptual volume faders, **Mute (`M`)**, **Solo (`S`)**, **Lock (`🔒`)**, open the **Piano Roll (`EDIT`)**, drag/save **`MID`**, or remove unwanted tracks in one click with the **Trash (`🗑`)** icon.
- **Layering with `+ SINGLE INSTRUMENT`:** Need a French Horn counter-melody, a legato String Ensemble pad, or a plucked Nylon Guitar arpeggio? Click **`+ SINGLE INSTRUMENT`** next to `GENERATE SONG`, pick the instrument and articulation, and the neural engine arranges it in harmony with your existing tracks or chord progression.
- **Right-Click Track Power Tools:** Right-click any track on the timeline to **rewrite just 4 bars, 8 bars, or a single section**, **reshape density/register/note length** in one click, or **replace a track with your own MIDI part** (for example, drop in your own bass line and the kick drum locks to it).
- **Import Melody (`.mid`):** Drop in a single-track melody MIDI file — AI MIDI Orchestrator auto-detects the key, analyzes the chord structure across verses and choruses, and arranges a full band around your vocal or lead line.
- **Real-Time Groove Engine:** Switch between *As played*, *Tight*, *Laid-back*, *Pushed*, and *Live drummer* to shift the micro-timing pocket of drums, bass, and comping instantaneously in both playback and MIDI export.
- **DAW-Ready Export & Drag-and-Drop:** Drag any track's **`MID`** button — or **`Export MIDI`** for the full arrangement — straight into Cubase, Studio One, Reaper, FL Studio, or Ableton. **`Export all takes`** saves every ready take as its own MIDI file, and **Options > File names...** sets prefix, date and suffix of the names. Export **Options** include section markers, a dedicated chord track, **CC1 dynamics curves** for orchestral sample libraries, and long/short or keyswitch articulations.
- **Projects (`.aio`) & Custom SoundFonts (`.sf2`):** Save complete sessions (all 4 takes, mixes, locks, chords, imported melody, and settings) with `Ctrl+S` / `Ctrl+O`, and set your favorite `.sf2` bank as your persistent **Default SF2**.

---

### Built-In Piano Roll Editor

<p align="center">
  <img src="assets/readme_pianoroll_15.png" alt="Piano Roll Editor" width="94%" />
</p>

Open the **Piano Roll Editor** by double-clicking any track or pressing its **`EDIT`** button to fine-tune an AI part before exporting to your DAW:

- **Direct Note Editing:** Double-click to add or delete notes, drag notes to move pitch/timing (with live audio preview), drag the right edge to resize duration, or box-select multiple notes to move/transpose them together.
- **MIDI CC Curve Editor & Freehand Pencil Tool:** Click the controller pill (`VEL ▾`) in the bottom-left lane to switch between **Velocity**, **CC11 (Expression)**, **CC1 (Modulation)**, **CC64 (Sustain Pedal)**, **CC7 (Volume)**, **CC10 (Pan)**, **CC91 (Reverb)**, and **CC93 (Chorus)**. Drag freely with the **Pencil** to draw smooth curves, hold **`Shift+Drag`** for straight linear crescendo/diminuendo ramps, or **right-click** the lane to smooth, clear, or drop in an orchestral arch swell.
- **DAW-Style Navigation:** Zoom horizontally and vertically (`H-`/`H+`, `V-`/`V+`, or `Ctrl+Wheel` / `Alt+Wheel`), toggle **`Follow ON`** to track or freeze the playhead while editing, pick your grid **Snap** resolution, audition in **Solo**, and step back anytime with **`Undo`** (`Ctrl+Z`).
- **Glitch-Free Live Sync:** Edits sync cleanly back into the live SoundFont mix without resetting your transport position.

---

### Arrange Window (`Arrange`)

<p align="center">
  <img src="assets/readme_arrange_16.png" alt="AI MIDI Orchestrator Arrange window: instruments by section, with the energy curve" width="94%" />
</p>

Open it with the **`Arrange`** button next to **`Edit chords...`** (or by right-clicking the timeline):

- **Grid:** left-click a cell to turn a part off or on in that section; right-click for *As written*, *Silent*, *Fill its silent bars*, *From Take 1–4* and *Rewrite this section (AI)*.
- **From take (`T1`–`T4`):** swaps a whole part for the one played in another take. On the theme row, its harmony and octave voices follow.
- **Energy:** drag a point up or down per section; at the lowest levels the drums also drop ghost notes and sixteenth hats.
- **`As written`** returns to the original arrangement, **`Undo`** (`Ctrl+Z`) steps back, `Space` plays, and a click on a section name listens from there.

The grid remembers its settings while the app is open. A saved project keeps the resulting notes, not the switches.

---

### Progression Editor (`Edit chords...`)

<p align="center">
  <img src="assets/readme_chords_15.png" alt="Progression Editor" width="94%" />
</p>

Take complete harmonic control before the band plays a single note:

- **Interactive Circle of Fifths & Chord Colouring:** Click any bar pad and pick a chord from the highlighted in-key Circle of Fifths, then customize **Colour** (`maj9`, `add9`, `m9`, `7sus4`, `dim7`, `13`, etc.) and **Slash Bass** inversions.
- **Split-Bar Passing Chords:** Right-click any bar to split it into 2 or 3 chords per bar — ideal for jazz turnarounds, gospel walk-ups, and cinematic passing harmonies — or click any pad to audition the piano voicing immediately.
- **Draggable Song Structure Timeline:** Drag section dividers in the bottom mini-timeline to resize *Intro*, *Verse*, *Chorus*, *Bridge*, *Final Chorus*, and *Outro*, add or split sections, right-click to rename or delete, and click **`Re-Analyze Chords`** when harmonizing an imported melody.
- **Live Preview & Instant Inspiration:** Press **`New ideas`** to cycle through genre-authentic progressions, and hit **`Preview from selected bar`** to hear the progression play through with live pad highlighting.

---

## Hear it

### ★ New in version 1.6: Rock Ballad

**[▶ Watch and listen (MP4)](https://github.com/maurizioorani/AiOrchestrator/blob/main/assets/audio/demo16_rock_ballad.mp4)** · [MP3](https://github.com/maurizioorani/AiOrchestrator/blob/main/assets/audio/demo16_rock_ballad.mp3) · [.mid](https://github.com/maurizioorani/AiOrchestrator/blob/main/assets/demo16_rock_ballad.mid)

Rock · 74 BPM · Electric grand piano, pick bass, clean arpeggio guitar, strings, trumpet, pad, voices, guitar answers and drums. In the final chorus a French horn adds a second voice to the theme and synth strings play it an octave higher.

### Eight more arrangements

All nine pieces were made with AI MIDI Orchestrator 1.6 and are played by its **built-in synth and bundled SoundFont, with no plug-ins** (only track levels and overall loudness were adjusted):

| | Style | Ensemble | Listen | MIDI |
| :--- | :--- | :--- | :---: | :---: |
| **Rock** | Rock · 129 BPM | Piano, pick bass, tremolo guitar, strings, alto sax, organ, horn section, drums | [▶ MP4](https://github.com/maurizioorani/AiOrchestrator/blob/main/assets/audio/demo16_rock.mp4) · [MP3](https://github.com/maurizioorani/AiOrchestrator/blob/main/assets/audio/demo16_rock.mp3) | [.mid](https://github.com/maurizioorani/AiOrchestrator/blob/main/assets/demo16_rock.mid) |
| **Pop Dreamy** | Pop · 96 BPM | Piano, pick bass, clean guitar, strings, flute, voices, guitar answers, drums | [▶ MP4](https://github.com/maurizioorani/AiOrchestrator/blob/main/assets/audio/demo16_pop_dreamy.mp4) · [MP3](https://github.com/maurizioorani/AiOrchestrator/blob/main/assets/audio/demo16_pop_dreamy.mp3) | [.mid](https://github.com/maurizioorani/AiOrchestrator/blob/main/assets/demo16_pop_dreamy.mid) |
| **Neo-Soul Smooth** | R&B · 78 BPM | DX piano, finger bass, nylon guitar, slow strings, tenor sax, flute, drums | [▶ MP4](https://github.com/maurizioorani/AiOrchestrator/blob/main/assets/audio/demo16_neosoul.mp4) · [MP3](https://github.com/maurizioorani/AiOrchestrator/blob/main/assets/audio/demo16_neosoul.mp3) | [.mid](https://github.com/maurizioorani/AiOrchestrator/blob/main/assets/demo16_neosoul.mid) |
| **Jazz Swing** | Jazz · 140 BPM | Piano, upright bass, jazz guitar, strings, muted trumpet, vibraphone, guitar answers, drums | [▶ MP4](https://github.com/maurizioorani/AiOrchestrator/blob/main/assets/audio/demo16_jazz_swing.mp4) · [MP3](https://github.com/maurizioorani/AiOrchestrator/blob/main/assets/audio/demo16_jazz_swing.mp3) | [.mid](https://github.com/maurizioorani/AiOrchestrator/blob/main/assets/demo16_jazz_swing.mid) |
| **Blues** | Blues · 90 BPM | Electric piano, bass, hollow-body guitar, strings, alto sax, Hammond, guitar answers, drums | [▶ MP4](https://github.com/maurizioorani/AiOrchestrator/blob/main/assets/audio/demo16_blues.mp4) · [MP3](https://github.com/maurizioorani/AiOrchestrator/blob/main/assets/audio/demo16_blues.mp3) | [.mid](https://github.com/maurizioorani/AiOrchestrator/blob/main/assets/demo16_blues.mid) |
| **Cinematic Romantic** | Film · 74 BPM | Piano, contrabass, clean guitar, violin, trumpet, pad, choir, drums | [▶ MP4](https://github.com/maurizioorani/AiOrchestrator/blob/main/assets/audio/demo16_cinematic_romantic.mp4) · [MP3](https://github.com/maurizioorani/AiOrchestrator/blob/main/assets/audio/demo16_cinematic_romantic.mp3) | [.mid](https://github.com/maurizioorani/AiOrchestrator/blob/main/assets/demo16_cinematic_romantic.mid) |
| **House** | Electronic · 120 BPM | Electric piano, synth bass, muted guitar, pad, lead, electronic drums | [▶ MP4](https://github.com/maurizioorani/AiOrchestrator/blob/main/assets/audio/demo16_house.mp4) · [MP3](https://github.com/maurizioorani/AiOrchestrator/blob/main/assets/audio/demo16_house.mp3) | [.mid](https://github.com/maurizioorani/AiOrchestrator/blob/main/assets/demo16_house.mid) |
| **Hypnotic House** | Electronic · 126 BPM | Polysynth, synth bass, muted guitar, pad, acid lead, electronic drums | [▶ MP4](https://github.com/maurizioorani/AiOrchestrator/blob/main/assets/audio/demo16_house_hypnotic.mp4) · [MP3](https://github.com/maurizioorani/AiOrchestrator/blob/main/assets/audio/demo16_house_hypnotic.mp3) | [.mid](https://github.com/maurizioorani/AiOrchestrator/blob/main/assets/demo16_house_hypnotic.mid) |

---

## AI MIDI Orchestrator Link (VST3 Plugin)

**AI MIDI Orchestrator Link** streams your live arrangement directly into your DAW as MIDI so you can drive Kontakt, Omnisphere, Keyscape, Spitfire, or any virtual instrument in real time:

- **Syncs to your DAW:** Follows host tempo, transport position, optional bar **Offset**, and DAW loop cycles with clean note-off handling.
- **Live Take Switching:** Change takes, groove, Piano Roll edits, or export options in the app and hear the update immediately through your DAW instruments.
- **Multi-Channel Routing:** One MIDI channel per track (drums on channel 10), including notes, CC1, CC11, sustain pedal, and pitch bend.
- **DAW Setup:** Supported in **Cubase**, **Reaper**, **Studio One**, and **FL Studio** (Windows 64-bit VST3). For **Ableton Live**, use direct drag-and-drop or **Export MIDI**.

---

## Under the Hood

AI MIDI Orchestrator is a **hybrid local system**. An arranging engine looks after form, harmony and voice leading, while the project's **own neural models** play the parts with the freedom of a band, so the music stays coherent without sounding stiff. It is a native Windows application: it uses an NVIDIA GPU when there is one and falls back to the processor when there is not.

---

## Requirements & Getting Started

| | Minimum | Recommended |
| :--- | :--- | :--- |
| **System** | Windows 10, 64-bit | Windows 11, 64-bit |
| **Graphics** | CPU fallback supported | NVIDIA GeForce RTX with up-to-date drivers |
| **Memory** | 8 GB RAM | 16 GB RAM |
| **Disk** | ~2.4 GB for the app (Lite: ~1.4 GB) + space for projects | SSD |

**How long a take takes.** As a guide, for one 32-bar take:

| | NVIDIA GPU (RTX 5070 Laptop) | CPU only (Core Ultra 9 275HX) |
| :--- | :--- | :--- |
| **R&B / Neo Soul** | about 5 seconds | about 25 seconds |
| **Pop** | about 10 seconds | a little over 1 minute |
| **Rock** | 12 to 17 seconds | about 1 and a half minutes |

Longer songs take proportionally longer, and an older processor needs more time. You can start listening to the first take while the others are being written.

1. Choose your installer from the [latest release](https://github.com/maurizioorani/AiOrchestrator/releases/latest) and run it (no administrator rights required; no internet connection needed after install):
   - **`AIMidiOrchestrator-Setup-1.6.1.exe` (Standard):** includes both the **Live HQ Natural SoundFont GM** and **TimGM6mb** for rich, realistic built-in preview right out of the box.
   - **`AIMidiOrchestrator-Setup-1.6.1-Lite.exe` (Lite):** lightweight download with **TimGM6mb** only — ideal for faster downloads or if you route MIDI straight into your DAW's own virtual instruments (or load your own `.sf2` via **Default SF2…**).
2. Open **AI MIDI Orchestrator 1.6.1**, pick a genre and mood (or shape your chords in **Edit chords…**), and press **GENERATE SONG** (or build track-by-track with **+ SINGLE INSTRUMENT**).
3. Audition all four takes, tweak notes and draw CC curves in the **Piano Roll**, lock your favorite parts to **REGENERATE** around them, and drag the MIDI straight into your DAW.

---

## Training Data Sources

### Original music and public-domain works
AI MIDI Orchestrator's training data includes original piano performances, compositions and arrangements by its developer, Maurizio Orani, as well as classical compositions in the public domain. These include classical and Baroque scores from [PDMX](https://github.com/pnlong/PDMX) (Long et al., 2024), a dataset licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).<sup>1</sup>

### Original MIDI material
The project also uses MIDI arrangements generated by AI MIDI Orchestrator itself.

### Groove MIDI Dataset
The project uses adapted excerpts of drum performances from the [Groove MIDI Dataset](https://magenta.tensorflow.org/datasets/groove) by Google LLC (Magenta), licensed under [Creative Commons Attribution 4.0 International](https://creativecommons.org/licenses/by/4.0/).

> Gillick, Roberts, Engel, Eck and Bamman, *Learning to Groove with Inverse Sequence Transformations*, ICML 2019.

---

## Feedback & License

- If the app ever closes unexpectedly, it writes a crash report to `%TEMP%\AIOrchestrator_crash.log`. Bug reports, musical feedback, and feature ideas are welcome via [GitHub Issues](https://github.com/maurizioorani/AiOrchestrator/issues).
- AI MIDI Orchestrator is proprietary software: see [LICENSE](LICENSE). **All music you create with it is 100% yours to use, release, and sell.**
- Guitar strumming reference: Freire et al., *Strumming on an acoustic nylon guitar*, SMC 2018.
- Training data credits: PDMX (Long, Novack, Berg-Kirkpatrick, McAuley, 2024) and Groove MIDI Dataset (Gillick, Roberts, Engel, Eck, Bamman, ICML 2019, © Google LLC), both licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

<sub><sup>1</sup> The training material of the R&B / Lo-Fi pianist also includes nine short piano pieces generated with AI.</sub>
