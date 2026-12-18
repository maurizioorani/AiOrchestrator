<p align="center">
  <img src="assets/aiorchestrator_logo.png" alt="AI Orchestrator logo" width="110" />
</p>

<h1 align="center">AI Orchestrator 1.5.6</h1>

<p align="center">
  <strong>A local AI arranging studio for Windows — built to spark musical ideas, not loops.</strong><br/>
  Pick a genre, mood, or your own chords and melody, and hear four genuinely different multi-track arrangements come to life in seconds.
</p>

<p align="center">
  <a href="https://maurizioorani.github.io/AiOrchestrator/"><img alt="Audio Demos & Website" height="28" src="https://img.shields.io/badge/Website%20%26%20Demos-Listen%20Live-14B8A6?style=for-the-badge" /></a>
  &nbsp;
  <a href="https://github.com/maurizioorani/AiOrchestrator/releases/latest"><img alt="Download for Windows" height="28" src="https://img.shields.io/badge/Download-v1.5.6%20·%20Windows%2010%20%7C%2011-0078D6?style=for-the-badge" /></a>
  &nbsp;
  <img alt="Engine" height="28" src="https://img.shields.io/badge/Engine-Native%20C%2B%2B%20%2B%20CUDA-16A34A?style=for-the-badge" />
  &nbsp;
  <img alt="Status" height="28" src="https://img.shields.io/badge/100%25%20Local-No%20Cloud%20·%20No%20Subscription-D97706?style=for-the-badge" />
</p>

<p align="center">
  <img src="assets/readme_main_15.png" alt="AI Orchestrator 1.5.5 Dark Studio — Per-Track LED MIDI Lanes & Dual-Ensemble Blending" width="96%" />
</p>

---

## Why it exists

AI Orchestrator is an **AI orchestration experiment** designed to be a **source of ideas**, not a replacement for musicians, arrangers, or your own creativity.

Think of it as a session band that never gets tired of saying *"what if we tried this?"*. Use it to:

- hear how your chord progression or melody sounds with a full band or orchestra;
- discover a groove, bass line, voicing, or counter-melody you hadn't thought of;
- get past a blank page and sketch complete song forms in seconds;
- study how instruments interact across genres, then drag the MIDI straight into your DAW and make it yours.

---

## Changelog — Recent Updates (v1.5.1 – v1.5.6)

### v1.5.6
- **Hip-Hop / Rap & R&B / Neo-Soul Refinement:** Improved groove phrasing, harmonic balance, and instrument polish across Rap and R&B arrangements.
- **Edit Chords `New ideas` & Genre Presets:** `New ideas` now keeps the currently selected preset active across all genres (varying only the chord progression), with dedicated Rap and R&B preset banks.

### v1.5.5
- **Much Lighter, Faster & More Responsive Studio:** Major zero-compromise performance overhaul across both UI and AI engine — persistent offscreen back-buffer with `rcPaint` clipping, header-only fast-path on 40 ms LCD ticks, `O(n)` precomputed timeline note cache, lock-free atomic mixer faders (zero audio dropouts while dragging), async background `link.mid` export, persistent `llama_batch` inference, calibrated pianist candidate threshold, and silent background CUDA/model warm-up on startup.
- **Second Ensemble Layer (`Blend +2nd`):** Combine up to two ensembles (*Primary* + optional *Secondary*, `None` by default) with genre-aware role merging, automatic sustained-bed deduplication, and a timbral color pass across all genres (while respecting locked tracks).
- **New Genres — Hip-Hop / Rap & R&B / Neo-Soul (Hybrid Neural + Specialist):** Dedicated engine (`hiphop_rnb_engine.cpp`) paired with the neural GGUF keyboard model and curated hypnotic/silky progressions across 6 sub-styles: **Boom Bap**, **Trap / Modern Rap** (half-time snare, 16th/32nd hi-hat rolls & kick-locked sub-808 bass), **West Coast / G-Funk**, **Neo-Soul / Smooth** (`m9`/`maj9` rolled Rhodes & laid-back pocket), **Modern R&B**, and **Upbeat R&B / Pop-Soul** — with minimal, non-orchestral track selection on *Full Band*.
- **More Creative Electronic / House Takes:** Hybrid neural keyboard phrasing on alternate takes (while preserving the iconic *Piano House* piano), plus expanded per-take GM synth palette rotation (*Polysynth*, *Sweep Pad*, *Halo Pad*, *Crystal Pluck*, *Atmosphere*, *Synth Strings 1/2*, *Synth Brass 1/2*, *Fifths/Calliope/Charang/Acid Leads*, *DX Piano*, *Clavinet*).
- **Tempo- & Genre-Adaptive Brass/Horns (`ta-ta-TAA` 3-Note Riffs) + Tamed Flute Counterpoint:** Trumpets, saxophones, and horn sections now adapt automatically to tempo and genre — playing crisp 3-note moving horn riffs (`ta-ta-TAA` across 3 distinct in-scale pitches), syncopated stabs, and turnaround hits on upbeat grooves (`≥104 BPM`, including swung monophonic Blues Shuffle sax with 4 rotating per-take phrasing styles), and warm, low-velocity sustained swells on ballads and slow/ambient tracks (`<86 BPM`), gated by song section. Flute parts now breathe with longer phrase rests and intentional call-and-response spacing.
- **Full 120-Instrument General MIDI Library (`000`–`119`) & Richer Electronic Palettes:** Expanded the per-track instrument selector from 43 to all **120 musical GM1 instruments** (excluding only the 8 Sound Effects `120–127`), and expanded Electronic/Dance subgenres and Synth blends with dynamic per-take timbral rotation (*Polysynth*, *Sweep Pad*, *Halo Pad*, *Crystal Pluck*, *Atmosphere*, *Synth Strings 1/2*, *Synth Brass 1/2*, *Fifths/Calliope/Charang/Acid Leads*, *DX Piano*, *Clavinet*).
- **Bugfixes & Quality-of-Life:**
  - *Imported Melody Lock, Bit-Exact Preservation & Section-Aware Harmonization:* Imported MIDI melodies now stay permanently locked (`🔒`) across generations and preserve 100% of their original notes, micro-timing, velocities, and CCs untouched, while feeding detected section boundaries (`section_starts`) into the melodic harmonizer for stronger cadences and form alignment. Unlocking the padlock (or deleting the imported melody track) automatically clears it so **GENERATE SONG** composes a fresh song from scratch.
  - *MIDI Export Options for Track Volumes (`CC7`) & Instrument Changes (`Program Change`):* Choose in **Options** next to Export whether exported MIDI files (full arrangement, drag-and-drop, and single tracks) include track mixer volumes (`CC7`) and instrument `Program Change` messages — ideal when routing straight into pre-configured DAW templates or Kontakt/Omnisphere patches.
  - *Piano Roll & Main Window `Undo` Fix:* Fixed both the Piano Roll `Undo` button (immediate visual update when adding/deleting notes) and the main studio `Undo` button (now saves a pre-edit snapshot on **Apply & Close** so Piano Roll edits can be undone from the main window).
  - *Ambient Bass, Progression Sync & Inline `BAR · BEAT · DIV` Edit:* Fixed Ambient bass (`Calm/Meditative`, `Dreamy`, etc.) to follow real chord roots/inversions smoothly instead of anchoring on the tonic, synchronized **`Edit chords…`** with the active timeline progression, and added double-click inline editing on **`BAR · BEAT · DIV`**.

### v1.5.3
- **Full CC11 (Expression) & CC1 (ModWheel) Coverage:** Choir/Voices, Grand Piano, and Guitar Answers now receive smooth, section-driven CC11 & CC1 curves just like Strings and Winds.
- **5-Gesture Vocal Choir Engine:** Expanded vocal phrasing into 5 varied gestures (descending sigh, ascending lift, 2-voice 3rd/6th duet, open-5th halo, and 3-note melodic arch).
- **More Realistic Guitar Answers & Piano Touch:** Lyrical 8th/dotted-8th guitar call-and-response phrasing with natural slides, plus softer, better-balanced piano velocities (especially in Intros).
- **Richer Ambient (*Calm Meditative*) Variety:** 5 rotating ambient piano styles (open sustained chords, sparse Eno/Budd echoes, gentle pedal pulse, 2-bar modal suspensions, and slow nocturne) plus rotating shimmer timbres (Rhodes, Vibraphone, Celesta, Crystal, Music Box).
- **Responsive LED Transport & Hi-Tech Backlit Pads:** The top Blue-LED transport console scales smoothly when resizing or maximizing the window, and Play (`▶`), Pause (`||`), and Stop (`■`) feature backlit LED vector icons with recessed light-pipes.
- **Drums & Percussion in `+ SINGLE INSTRUMENT` + `New Project (Ctrl+N)`:** Added 6 GM drum kits (Channel 10) to Single Instrument, faster empty-project generation, and **Project → New project** (`Ctrl+N`) to start fresh from scratch.
- **Drum Kit / Instrument Loop Fix:** Changing a drum kit or instrument preset now updates the embedded MIDI `ProgramChange` in the live playback timeline and take data so it never reverts on loop.

### v1.5.2
- **Logic-Style Per-Track LED MIDI Lanes:** Dedicated horizontal color-coded DAW lanes with glowing LED indicators, pitch range (`RNG`), and glossy MIDI region capsules.
- **8 Ensemble Presets (`ENSEMBLE FOR GENERATE SONG`):** Quick one-click ensemble checkboxes (*Full Band*, *Band (No Choir)*, *Acoustic / Folk*, *Orchestra / Film*, *Jazz Combo*, *Ambient / Ethereal*, *Electronic / Synth*, *Piano & Strings*).
- **Piano Roll `Regenerate`, `Articulations ▾` & 50 FPS 2-Layer Cache:** Regenerate individual tracks inside the Piano Roll with `Ctrl+Z` Undo, access all 7 reshaping/rewrite articulations from an organized menu, open the Piano Roll immediately while Takes 2–4 finish generating, and enjoy `<0.5%` CPU rendering even on CPU-only PCs.

### v1.5.1
- **Per-Monitor V2 High-DPI Scaling & `View` Menu:** Automatic screen-fit at 125%/150% Windows scaling, compact resizing down to `1180×736`, and quick presets (*Fit to Screen*, *Compact*, *Standard*, *Wide Studio*, *Maximize*).
- **Lydian Scale (`1–2–3–#4–5–6–7`):** Added full Lydian mode support with dedicated modal progressions.

---

## What's New in AI Orchestrator 1.5

Version 1.5 is our biggest leap forward, centered around **two major pillars**:

### 1. A More Creative Hybrid & Deterministic Arranging Engine
We rebuilt the arranging rules and sampling pipeline so that **Take 1 through Take 4 no longer feel like minor variations of the same blueprint** — they play like four different session bands interpreting your idea, while keeping the exact same lightweight local footprint (zero extra RAM or VRAM):

- **Orthogonal Take Profiles:** Each of the four takes carries its own musical identity across temperature spread, phrasing density, register voicing, and song form — moving from tight, studio-clean takes to bolder, more adventurous arrangements.
- **Anti-Repetition Neural Sampling:** Both the Band and Pianist transformers use a lightweight pitch repetition penalty and wider nucleus sampling, preventing monotonous loops without sacrificing harmonic coherence.
- **Elastic Section Evolution:** Repeated sections (*Verse 2*, *Chorus 2*, *Final Chorus*) keep their opening bars recognizable while letting the AI evolve the second half, builds, and phrase endings fresh.
- **Living 4-Bar Drum Phrasing:** Drums now breathe in **4-bar musical phrases** with free 4th-bar turnaround fills, while a softened drum guard-rail lets syncopated 16th-note kicks and natural fills survive intact.
- **Broader Harmony & Functional Reharmonization:** Expanded progression pool rotation plus subtle take-level functional substitutions so familiar chord archetypes voice and resolve differently from take to take.
- **Compose One Instrument at a Time (`+ SINGLE INSTRUMENT`):** Build an arrangement layer-by-layer — even starting from an empty project following your **Edit chords…** progression — or add extra orchestral strings, woodwinds, brass, guitars, keys, mallets, voices, or bass onto any generated take, harmonized by the neural engine and shaped by your chosen articulation (*Strum / Rhythm*, *Arpeggio*, *Answers / Fills*, *Counter-Melody*, *Harmonic Calls*, *Sustained / Pad*, or *Bass Groove*).
- **Natural Two-Hand Piano Inversions:** Fast Rock, Pop, and Funk chord comping automatically folds unrealistic octave leaps into smooth 1st/2nd inversions within a playable human hand span while leaving single-note melodic runs, flourishes, and arpeggios 100% untouched.
- **Genre-by-Genre Musical Upgrades:**
  - **Jazz:** **4 distinct Jazz Piano comping styles** across takes (*Bill Evans* rootless A/B voicings, *Red Garland* syncopated offbeat stabs, *McCoy Tyner* open quartal stacks, *Wynton Kelly / Bud Powell* bebop bounce, plus *Jobim Bossa* & *Ballad*), 5 ride-cymbal phrasings, kick bombs, 4-bar turnaround fills, walking-bass skip-beat pickups, melodic vibraphone ripples, and 4 horn arranging styles.
  - **Electronic / House:** **3–4 bass grooves per subgenre** (*Deep House, Melodic Techno, Techno, Progressive, Trance*) with per-take rotation, **4 chord-stab rhythms**, **6 unlocked pad gate patterns**, and **10 arpeggio figures** (including Acid 303, Berlin-school polyrhythms, and euphoric offbeat plucks).
  - **Rock:** Combinatorial drum engine (**4 kick phrases × 3 hi-hat/ride articulations × variable ghost-note cells**) so every take locks into a different pocket.
  - **Funk & Disco:** Expanded to **8 distinct pockets** (3 separate Disco grooves for Verse/Chorus contrast, Acid-Jazz/Jamiroquai bounce, Nu-Disco, and Chic-style strut).
  - **Cinematic / Film:** Expanded multi-section cinematic forms, elastic chorus/finale builds, wider orchestral register spread, and subtle take-level reharmonization.
  - **Blues & Ambient:** Full per-take feel rotation across *Texas, Boogie, Jazz-Blues, Chicago, Slow* and *Calm, Sunrise, Space, Dark, Loops*, plus expanded multi-section forms for Classical, Baroque, and Ambient.

### 2. Modern Dark Studio 1.5 Restyling & Built-In Editing Suite
The entire interface has been redesigned from the ground up into a **modern, resizable Dark Studio workspace**:

- **Obsidian Dark Studio Theme:** Clean slate-obsidian panels, rounded cards, glowing LED rotary knobs (with double-click numeric entry), high-contrast owner-drawn buttons, and native Windows 10/11 dark-mode controls across every window.
- **Unified Hardware Transport Plate & Interactive LED LCD:** Logic-style top console plate fusing the Blue-LED LCD (**Bar · Beat · Div**, **Time**, **BPM** with vertical drag / double-click inline entry, clickable **Time Signature** `4/4, 3/4, 6/8, 2/4, 5/4, 7/8`, and live **Section & Chord**) directly above **`PLAY` · `PAUSE` · `STOP` · `This take / All takes`**.
- **Sidebar-Free Wide Timeline & Dynamic `GENERATE SONG` / `REGENERATE`:** The entire left sidebar has been eliminated so the multi-track timeline stretches wide across the studio. **`GENERATE SONG`** (emerald) automatically switches to **`REGENERATE`** (amber, matching the padlock icon) whenever you lock one or more tracks — building 4 full-band takes around your locked parts. Every track lane also includes a one-click **Trash (`🗑`)** delete button.
- **Built-In Dark Studio Piano Roll & MIDI CC Pencil Editor:** Double-click any track (or click **`EDIT`**) to edit notes, lengths, and velocities, plus switch the bottom controller lane (`VEL ▾`) to **CC11 Expression, CC1 Modulation, CC64 Sustain, CC7 Volume, CC10 Pan, CC91 Reverb, or CC93 Chorus** and draw smooth curves freehand with the **Pencil tool** (or straight ramps with `Shift+Drag`).
- **Dark Studio Progression Editor:** Redesigned dark chord pads, dark interactive Circle of Fifths, split-bar chord editing (multiple passing chords per bar), and a draggable section timeline.
- **Perceptual Audio Faders, Balanced Rock/Keys Mix & Clean MIDI/CC Stop:** Logarithmic master & per-track volume tapers, balanced keyboard/organ studio levels, and a full MIDI/CC panic stop (`CC64` sustain off, `CC120` All Sound Off, `CC123` All Notes Off, pitch wheel reset) so notes and pedals never hang.

---

## Inside the Studio — Producer Workflow Guide

### Main Studio Window

<p align="center">
  <img src="assets/readme_main_15.png" alt="AI Orchestrator 1.5 Main Studio Window" width="94%" />
</p>

Everything you need to go from a blank idea to a multi-track arrangement is laid out in one view:

- **Song Controls & Rotary Knobs:** Choose from curated genres (*Pop, Rock, Jazz, Blues, Electronic / House, Cinematic / Film, Ambient, Hip-Hop / Rap, R&B / Neo-Soul*), 55+ moods/feels, 8 scales (including *Lydian*), and song lengths from 4 to 128 bars. Dial in **Melodic Density**, **Key** (interactive Circle of Fifths), **Creativity** (from studio-safe to bold runs), and **Harmony** (from clean triads to rich extensions & passing chords). Double-click any knob readout to type an exact value.
- **Two Clear Composition Workflows (`GENERATE SONG` / `REGENERATE` vs `+ SINGLE INSTRUMENT`):** Press **`GENERATE SONG`** (emerald) to compose four complete multi-track takes (`T1`–`T4`) at once using the checked **`INSTRUMENTS FOR GENERATE SONG`**, or click **`+ SINGLE INSTRUMENT`** (cyan) right beside it to compose one instrument at a time with your chosen articulation — even starting from a blank project following your **Edit chords…** progression. Lock any track (`🔒`) you love and `GENERATE SONG` automatically turns into amber **`REGENERATE`**, orchestrating 4 full-band takes around your locked parts. Use **Compare A/B** (`F5`–`F8`) to switch takes seamlessly on the exact same beat.
- **Multi-Track Mixer, Per-Track Delete & Live Editing:** Each track lane lets you swap GM instruments/drum kits, adjust perceptual volume faders, **Mute (`M`)**, **Solo (`S`)**, **Lock (`🔒`)**, open the **Piano Roll (`EDIT`)**, drag/save **`MID`**, or remove unwanted tracks in one click with the **Trash (`🗑`)** icon.
- **Layering with `+ SINGLE INSTRUMENT`:** Need a French Horn counter-melody, a legato String Ensemble pad, or a plucked Nylon Guitar arpeggio? Click **`+ SINGLE INSTRUMENT`** next to `GENERATE SONG`, pick the instrument and articulation, and the neural engine arranges it in harmony with your existing tracks or chord progression.
- **Right-Click Track Power Tools:** Right-click any track on the timeline to **rewrite just 4 bars, 8 bars, or a single section**, **reshape density/register/note length** in one click, or **replace a track with your own MIDI part** (for example, drop in your own bass line and the kick drum locks to it).
- **Import Melody (`.mid`):** Drop in a single-track melody MIDI file — AI Orchestrator auto-detects the key, analyzes the chord structure across verses and choruses, and arranges a full band around your vocal or lead line.
- **Real-Time Groove Engine:** Switch between *As played*, *Tight*, *Laid-back*, *Pushed*, and *Live drummer* to shift the micro-timing pocket of drums, bass, and comping instantaneously in both playback and MIDI export.
- **DAW-Ready Export & Drag-and-Drop:** Drag any track's **`MID`** button — or **`Export MIDI`** for the full arrangement — straight into Cubase, Studio One, Reaper, FL Studio, or Ableton. Export **Options** include section markers, a dedicated chord track, **CC1 dynamics curves** for orchestral sample libraries, and long/short or keyswitch articulations.
- **Projects (`.aio`) & Custom SoundFonts (`.sf2`):** Save complete sessions (all 4 takes, mixes, locks, chords, imported melody, and settings) with `Ctrl+S` / `Ctrl+O`, and set your favorite `.sf2` bank as your persistent **Default SF2**.

---

### Built-In Piano Roll Editor

<p align="center">
  <img src="assets/readme_pianoroll_15.png" alt="AI Orchestrator 1.5 Piano Roll Editor" width="94%" />
</p>

Open the **Piano Roll Editor** by double-clicking any track or pressing its **`EDIT`** button to fine-tune an AI part before exporting to your DAW:

- **Direct Note Editing:** Double-click to add or delete notes, drag notes to move pitch/timing (with live audio preview), drag the right edge to resize duration, or box-select multiple notes to move/transpose them together.
- **MIDI CC Curve Editor & Freehand Pencil Tool:** Click the controller pill (`VEL ▾`) in the bottom-left lane to switch between **Velocity**, **CC11 (Expression)**, **CC1 (Modulation)**, **CC64 (Sustain Pedal)**, **CC7 (Volume)**, **CC10 (Pan)**, **CC91 (Reverb)**, and **CC93 (Chorus)**. Drag freely with the **Pencil** to draw smooth curves, hold **`Shift+Drag`** for straight linear crescendo/diminuendo ramps, or **right-click** the lane to smooth, clear, or drop in an orchestral arch swell.
- **DAW-Style Navigation:** Zoom horizontally and vertically (`H-`/`H+`, `V-`/`V+`, or `Ctrl+Wheel` / `Alt+Wheel`), toggle **`Follow ON`** to track or freeze the playhead while editing, pick your grid **Snap** resolution, audition in **Solo**, and step back anytime with **`Undo`** (`Ctrl+Z`).
- **Glitch-Free Live Sync:** Edits sync cleanly back into the live SoundFont mix without resetting your transport position.

---

### Progression Editor (`Edit chords...`)

<p align="center">
  <img src="assets/readme_chords_15.png" alt="AI Orchestrator 1.5 Progression Editor" width="94%" />
</p>

Take complete harmonic control before the band plays a single note:

- **Interactive Circle of Fifths & Chord Colouring:** Click any bar pad and pick a chord from the highlighted in-key Circle of Fifths, then customize **Colour** (`maj9`, `add9`, `m9`, `7sus4`, `dim7`, `13`, etc.) and **Slash Bass** inversions.
- **Split-Bar Passing Chords:** Right-click any bar to split it into 2 or 3 chords per bar — ideal for jazz turnarounds, gospel walk-ups, and cinematic passing harmonies — or click any pad to audition the piano voicing immediately.
- **Draggable Song Structure Timeline:** Drag section dividers in the bottom mini-timeline to resize *Intro*, *Verse*, *Chorus*, *Bridge*, *Final Chorus*, and *Outro*, add or split sections, right-click to rename or delete, and click **`Re-Analyze Chords`** when harmonizing an imported melody.
- **Live Preview & Instant Inspiration:** Press **`New ideas`** to cycle through genre-authentic progressions, and hit **`Preview from selected bar`** to hear the progression play through with live pad highlighting.

---

## Hear it

Nine arrangements straight out of AI Orchestrator, with **no editing and no plug-ins** (in the Rock demo and the last three, only track levels were adjusted):

| | Style | Ensemble | Listen | MIDI |
| :--- | :--- | :--- | :---: | :---: |
| **Electronic** | Electronic · 124 BPM | Poly synth, synth bass, sweep pad, crystal pluck, electronic drums | [▶ MP3](assets/audio/demo_electronic_13.mp3) · [MP4](assets/audio/demo_electronic_13.mp4) | [.mid](assets/demo_electronic_13.mid) |
| **Rock** | Rock · 128 BPM | Piano, pick bass, distortion guitar, strings, trumpet, rock organ, drums, guitar answers | [▶ MP3](assets/audio/demo_rock.mp3) · [MP4](assets/audio/demo_rock.mp4) | [.mid](assets/demo_rock.mid) |
| **Nylon Ballad** | Pop · 86 BPM | Rhodes, electric bass, nylon guitar, slow strings, French horn, pad, drums, guitar answers, voices | [▶ MP3](assets/audio/demo_nylon_ballad.mp3) · [MP4](assets/audio/demo_nylon_ballad.mp4) | [.mid](assets/demo_nylon_ballad.mid) |
| **Pop Ballad** | Pop · 91 BPM | Piano, bass, nylon guitar, strings, trumpet, pad, drums, voices | [▶ MP3](assets/audio/demo1.mp3) · [MP4](assets/audio/demo1.mp4) | [.mid](assets/demo1.mid) |
| **Jazz** | Jazz · 140 BPM | Piano, upright bass, jazz guitar, strings, trumpet, vibraphone, brushes | [▶ MP3](assets/audio/demo_jazz.mp3) · [MP4](assets/audio/demo_jazz.mp4) | [.mid](assets/demo_jazz.mid) |
| **Cinematic** | Film · 92 BPM | Piano, bass, guitar, violin, flute, pad, drums, choir | [▶ MP3](assets/audio/demo_cinematic.mp3) · [MP4](assets/audio/demo_cinematic.mp4) | [.mid](assets/demo_cinematic.mid) |
| **Romantic Pop** | Pop · 93 BPM | Piano, bass, clean guitar, strings, flute, pad, drums, guitar answers, voices | [▶ MP3](assets/audio/demo_romantic_pop.mp3) · [MP4](assets/audio/demo_romantic_pop.mp4) | [.mid](assets/demo_romantic_pop.mid) |
| **Pop with Horn** | Pop · 96 BPM | Piano, bass, clean guitar, slow strings, French horn, pad, drums, guitar answers, voices | [▶ MP3](assets/audio/demo_pop_horn.mp3) · [MP4](assets/audio/demo_pop_horn.mp4) | [.mid](assets/demo_pop_horn.mid) |
| **Electronic House** | Electronic · 128 BPM | Poly synth, synth bass, muted guitar, synth strings, square and saw leads, electronic drums | [▶ MP3](assets/audio/demo_electronic_house.mp3) · [MP4](assets/audio/demo_electronic_house.mp4) | [.mid](assets/demo_electronic_house.mid) |

---

## AI Orchestrator Link (VST3 Plugin)

**AI Orchestrator Link** streams your live arrangement directly into your DAW as MIDI so you can drive Kontakt, Omnisphere, Keyscape, Spitfire, or any virtual instrument in real time:

- **Syncs to your DAW:** Follows host tempo, transport position, optional bar **Offset**, and DAW loop cycles with clean note-off handling.
- **Live Take Switching:** Change takes, groove, Piano Roll edits, or export options in the app and hear the update immediately through your DAW instruments.
- **Multi-Channel Routing:** One MIDI channel per track (drums on channel 10), including notes, CC1, CC11, sustain pedal, and pitch bend.
- **DAW Setup:** Supported in **Cubase**, **Reaper**, **Studio One**, and **FL Studio** (Windows 64-bit VST3). For **Ableton Live**, use direct drag-and-drop or **Export MIDI**.

---

## Under the Hood

AI Orchestrator is a **hybrid local system**: a deterministic **arranging engine** plans song form, harmonic trajectories, and voice-leading boundaries, while two **custom neural transformer models** perform the parts locally via native `llama.cpp` (GGUF) with CUDA acceleration on NVIDIA GPUs (and automatic CPU fallback).

```mermaid
flowchart LR
    U["Your choices<br/>genre · mood · key · tempo<br/>creativity · harmony · instruments<br/>(or your own chords / melody)"] --> P
    P["Song planner<br/>form & sections · energy curve<br/>chord progression · take personality"] --> B
    P --> K
    P --> G
    B["Band model<br/>drums · bass · guitar · strings<br/>brass · synth · choir"] --> A
    K["Pianist model<br/>two-handed keyboard part"] --> A
    G["Genre specialists<br/>swing · shuffle · house · rock<br/>ambient textures"] --> A
    A["Arranger & polish<br/>counter-melodies · voice leading<br/>registers · clash control · dynamics"] --> O
    O["4 takes<br/>live playback · Piano Roll<br/>VST3 Link · MIDI export"]
```

| | Band Model | Pianist Model |
| :--- | :--- | :--- |
| **Role** | Writes the full ensemble part by part: drums, bass, guitars, strings, brass/winds, synths, and choir | Performs two-handed keyboard parts: voicings, comping, fills, and runs |
| **Architecture** | Llama-style decoder-only transformer (~71.5M parameters, 10 layers, 4,096-token context) | Band model specialized via LoRA fine-tuning on real keyboard performances, then merged |
| **Vocabulary** | Compact 489-token symbolic music language (timing, pitch, duration, velocity, role, section, chord) | Same symbolic language, dedicated to two-handed piano |
| **Inference** | Native C++17 + `llama.cpp` (GGUF), CUDA on NVIDIA GPUs with CPU fallback | Multi-candidate selection + two-hand playability verification |

**Guided freedom:** Purely neural generation tends to drift out of key, loop monotonously, or pile instruments into the same register, while purely rule-based generators sound stiff. AI Orchestrator 1.5 balances both worlds so the arranging engine protects musical form, harmony, and voice leading while the neural models and combinatorial groove engines stay free to improvise phrasing, syncopation, comping voicings, and fills differently on every take.

---

## Requirements & Getting Started

| | Minimum | Recommended |
| :--- | :--- | :--- |
| **System** | Windows 10, 64-bit | Windows 11, 64-bit |
| **Graphics** | CPU fallback supported | NVIDIA GeForce RTX with up-to-date drivers |
| **Memory** | 8 GB RAM | 16 GB RAM |
| **Disk** | ~2.2 GB for the app + space for projects | SSD |

1. Choose your installer from the [latest release](https://github.com/maurizioorani/AiOrchestrator/releases/latest) and run it (no administrator rights required; no internet connection needed after install):
   - **`AIOrchestrator-Setup-1.5.6.exe` (Standard):** includes both the **Live HQ Natural SoundFont GM** and **TimGM6mb** for rich, realistic built-in preview right out of the box.
   - **`AIOrchestrator-Setup-1.5.6-Lite.exe` (Lite):** lightweight download with **TimGM6mb** only — ideal for faster downloads or if you route MIDI straight into your DAW's own virtual instruments (or load your own `.sf2` via **Default SF2…**).
2. Open **AI Orchestrator 1.5.6**, pick a genre and mood (or shape your chords in **Edit chords…**), and press **GENERATE SONG** (or build track-by-track with **+ SINGLE INSTRUMENT**).
3. Audition all four takes, tweak notes and draw CC curves in the **Piano Roll**, lock your favorite parts to **REGENERATE** around them, and drag the MIDI straight into your DAW.

---

## Feedback & License

- If the app ever closes unexpectedly, it writes a crash report to `%TEMP%\AIOrchestrator_crash.log`. Bug reports, musical feedback, and feature ideas are welcome via [GitHub Issues](https://github.com/maurizioorani/AiOrchestrator/issues).
- AI Orchestrator is proprietary software: see [LICENSE](LICENSE). **All music you create with it is 100% yours to use, release, and sell.**
- Training data credits: PDMX (Long, Novack, Berg-Kirkpatrick, McAuley, 2024) and Groove MIDI Dataset (Gillick, Roberts, Engel, Eck, Bamman, ICML 2019, © Google LLC), both licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
