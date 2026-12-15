<p align="center">
  <img src="assets/aiorchestrator_logo.png" alt="AI Orchestrator logo" width="110" />
</p>

<h1 align="center">AI Orchestrator</h1>

<p align="center">
  <strong>An AI arranging assistant for Windows, to spark ideas for your songs.</strong><br/>
  Choose a genre and a mood, and get a full multi-track arrangement to listen to, explore and take into your own music.
</p>

<p align="center">
  <a href="https://github.com/maurizioorani/AiOrchestrator/releases/latest"><img alt="Download for Windows" height="28" src="https://img.shields.io/badge/Download-Windows%2010%20%7C%2011-0078D6?style=for-the-badge" /></a>
  &nbsp;
  <img alt="Status" height="28" src="https://img.shields.io/badge/Status-early%20release%20·%20feedback%20welcome-D97706?style=for-the-badge" />
</p>

> [!WARNING]
> **Known issue in the 1.3.3 installer: Generate crashes on some PCs.** On some computers AI Orchestrator closes as soon as you press **Generate** (Windows reports an error in `MSVCP140.dll`). The installer ships an older Visual C++ runtime than the GPU engine needs. A corrected installer is on its way.
>
> **Fix it now (2 minutes):**
> 1. Close AI Orchestrator and install the latest **Microsoft Visual C++ Redistributable (x64)** from Microsoft: <https://aka.ms/vs/17/release/vc_redist.x64.exe>.
> 2. Open `%LOCALAPPDATA%\Programs\AIOrchestrator` and delete these six files: `msvcp140.dll`, `msvcp140_1.dll`, `msvcp140_2.dll`, `msvcp140_atomic_wait.dll`, `vcruntime140.dll`, `vcruntime140_1.dll`.
> 3. Start AI Orchestrator again. It now uses the up-to-date runtime installed by Windows.

<p align="center">
  <img src="assets/readme_1.jpg" alt="AI Orchestrator main window" width="92%" />
</p>

## Why it exists

AI Orchestrator is meant to be a **source of ideas**, not a replacement for musicians, arrangers or your own creativity.

Think of it as a bandmate who never gets tired of saying *"what if we tried this?"*. Use it to:

- hear how your chords might sound with a full band or an orchestra;
- find a groove, a bass line or a counter-melody you hadn't thought of;
- get past a blank page and start sketching;
- study how parts can fit together in different genres.

Then take what you like into your DAW and make it yours. The final musical decisions are, and should stay, yours.

---

## Hear it

Seven arrangements straight out of AI Orchestrator, with **no editing and no plug-ins**. In the last three, only the levels of a few tracks were adjusted.

| | Style | Ensemble | Listen | MIDI |
| :--- | :--- | :--- | :---: | :---: |
| **Nylon Ballad** | Pop · 86 BPM | Rhodes, electric bass, nylon guitar, slow strings, French horn, pad, drums, guitar answers, voices | [▶ MP3](assets/audio/demo_nylon_ballad.mp3) · [MP4](assets/audio/demo_nylon_ballad.mp4) | [.mid](assets/demo_nylon_ballad.mid) |
| **Pop Ballad** | Pop · 91 BPM | Piano, bass, nylon guitar, strings, trumpet, pad, drums, voices | [▶ MP3](assets/audio/demo1.mp3) · [MP4](assets/audio/demo1.mp4) | [.mid](assets/demo1.mid) |
| **Jazz** | Jazz · 140 BPM | Piano, upright bass, jazz guitar, strings, trumpet, vibraphone, brushes | [▶ MP3](assets/audio/demo_jazz.mp3) · [MP4](assets/audio/demo_jazz.mp4) | [.mid](assets/demo_jazz.mid) |
| **Cinematic** | Film · 92 BPM | Piano, bass, guitar, violin, flute, pad, drums, choir | [▶ MP3](assets/audio/demo_cinematic.mp3) · [MP4](assets/audio/demo_cinematic.mp4) | [.mid](assets/demo_cinematic.mid) |
| **Romantic Pop** | Pop · 93 BPM | Piano, bass, clean guitar, strings, flute, pad, drums, guitar answers, voices | [▶ MP3](assets/audio/demo_romantic_pop.mp3) · [MP4](assets/audio/demo_romantic_pop.mp4) | [.mid](assets/demo_romantic_pop.mid) |
| **Pop with Horn** | Pop · 96 BPM | Piano, bass, clean guitar, slow strings, French horn, pad, drums, guitar answers, voices | [▶ MP3](assets/audio/demo_pop_horn.mp3) · [MP4](assets/audio/demo_pop_horn.mp4) | [.mid](assets/demo_pop_horn.mid) |
| **Electronic House (earlier demo)** | Electronic · 128 BPM | Poly synth, synth bass, muted guitar, synth strings, square and saw leads, electronic drums | [▶ MP3](assets/audio/demo_electronic_house.mp3) · [MP4](assets/audio/demo_electronic_house.mp4) | [.mid](assets/demo_electronic_house.mid) |

---

## What's new in AI Orchestrator 1.3.3

Save a session as an **.aio project**, compare two takes at the same beat and control how much melody the band plays. All ten Electronic / House styles have revised arrangements.

[Download for Windows](https://github.com/maurizioorani/AiOrchestrator/releases/latest) &middot; [Italian guide](LEGGIMI-1.3.md)

### Save and reopen projects

Use **Ctrl+S** to save an **.aio** project, **Ctrl+Shift+S** to save a copy and **Ctrl+O** to reopen one. Finish or cancel generation and close Edit Chords first. Save before starting a fresh set of takes. There is no autosave.

A project stores the available takes, active take, MIDI events, instrument choices, locks, mixer levels, mute and solo states, markers, applied chords, imported melody, generation settings and export options. Playback starts stopped when you reopen it. The SoundFont, model files, comparison slot assignments and undo history stay outside the project. Use **Export MIDI** to take the music into a DAW.

### Control melody and tempo

**Melodic Density** works in every genre. Drag the upper-left knob vertically from 0% to 100%, or use the mouse wheel for five-point steps. Hold Shift for one-point steps. Ctrl+click restores **Auto**. The project saves this setting. Use **Generate** or **Regenerate** to hear the change.

In Electronic / House, Auto follows the subgenre and leaves room for an imported melody. In other genres, Auto preserves the original arrangement. Lower values reduce generated melodic figures while keeping bass, drums, locked parts and imported melodies intact.

**Tempo under Generate.** The recessed BPM field to the left of Speed shows the base tempo. Choose a genre and feel for a suggested starting tempo, or open a project to use the saved value. Drag the BPM value up or right to increase it, down or left to decrease it. Type a value from 60 to 180 and press Enter, or click the arrows to change it by one BPM at a time. Hold an arrow to repeat. Escape cancels an edit. Changing BPM updates the takes without rewriting the notes. Speed remains a separate playback multiplier. While Link follows a DAW, the field shows the host tempo and manual controls are disabled.

### Electronic / House

The new arrangements use shorter motifs and leave room for the rhythm section. UK Garage puts the syncopated bass and two-step beat up front. Deep House replaces the square lead with FM electric piano. Piano House, Melodic Techno, Electro Breaks, Euphoric / Progressive, Trance, Techno, Drum & Bass and Synthwave each have their own timing and phrasing. The engine can leave an enabled part silent. It no longer adds automatic choir and guitar counter-lines in these styles.

The following examples apply to Electronic / House.

| Setting | What to expect |
| --- | --- |
| Auto | Uses the subgenre default and leaves space for an imported melody. |
| 0% | Omits generated synth hooks and arpeggios. Bass, chords and drums can still play. |
| 25% / 50% | Short, sparse phrases or a more balanced lead. |
| 75% / 100% | Longer or more frequent melodic phrases. |

The percentage controls phrasing, so 50% does not mean exactly half the notes.

### Compare two takes without losing the beat

Open **Project > Open project** (Ctrl+O) and choose [UK_Garage.aio](Compare131/UK_Garage.aio) or [Deep_House.aio](Compare131/Deep_House.aio) from the installed **Compare131** folder. Press Play, then **F7** during bar 9 or later. Take A plays the earlier arrangement. Take B plays the revised version. Each pair uses the same seed, tempo, chords and song structure. The ten projects cover all Electronic / House subgenres.

| Compare A/B | Shortcut |
| --- | --- |
| Select A (initially Take 1) | F5 |
| Select B (initially Take 2) | F6 |
| Switch at the current beat | F7 |
| Return to normal playback | F8 |

Use **Assign A** and **Assign B** to compare any two ready takes. Each keeps its own mix. Comparison pauses automatic take switching. Sustained notes restart their attack when you switch. The slots refer to the current takes, so use **Save project as** before experimenting with the examples. Regeneration always uses the current engine.

### MIDI import, mixer and export

- **Preview before importing.** Choose a track and channel, then double-click or press **Preview**. Playback begins near its first note. Use **Stop**, **Import** or **Cancel**. This works for melodies and guide parts. Mixed-channel files keep melodic parts separate from drums. Notes crossing the 128-bar limit end at the boundary.
- **Per-take mix.** Switch takes without losing volume, mute or solo settings. Regeneration matches parts by role and name when tracks change order.
- **Export Options.** Choose all tracks, audible tracks following Mute and Solo, or solo tracks only. These filters apply to full MIDI saves and drag-and-drop. Link continues to receive all instrumental parts. Section markers and the chord track have separate switches. Turn off the chord track to omit its playable reference notes.
- **Engine status.** Standby is normal at startup. The models load on demand. The app reports whether the band and piano models are loaded and indicates procedural fallback.

<details>
<summary>Earlier releases</summary>

**Version 1.2**

- **A better pianist.** The pianist model was retrained with more data: new piano parts written by the author for pop, ballad, gospel, dance, blues, jazz, cinematic and house, plus its own **rock** piano style, used in rock takes.



**Version 1.1**

1. **Drag & drop into your DAW.** Drag a track's **MID** button, or the **Export MIDI** button for the whole arrangement, straight onto a track in Cubase, Studio One, Reaper, FL Studio or Ableton. A plain click still opens the save dialog.
2. **Rewrite only the bars that don't work.** Right-click a track in the timeline and rewrite just 4 bars, 8 bars or a whole section of it. Everything before and after stays exactly as it was. Undo is always one click away.
3. **Arrange around your own part.** Right-click a track and replace it with your own bass line or riff from a MIDI file. It is locked, and the rest of the band is rewritten around it. With a bass line, the kick drum follows its rhythm.
4. **Groove control.** A new **Groove** menu: *As played*, *Tight*, *Laid-back*, *Pushed* or *Live drummer*. It changes the micro-timing of drums, bass and comping together, instantly and without regenerating, both in playback and in the exported MIDI.
5. **Song structure in the DAW.** The exported arrangement carries **section markers** (Intro, Verse 1, Chorus…) and a **chord track** with every chord name, so your project opens already labelled.
6. **Ready for orchestral libraries.** In **Options** next to Export:
   - **CC1 dynamics curves** for strings, brass, winds and choir that follow the phrasing, alongside the existing CC11 expression;
   - **articulations**: long and short notes on separate tracks, or keyswitches (C0 long, C#0 short, D0 pizzicato).

   Libraries map these controllers differently, so check your library's manual and adjust it if needed.
7. **Reshape a part in one click.** Make it sparser, turn it into long pad-like notes, make it shorter and more rhythmic, or move it into another register. No cleaning up note by note in the DAW.

</details>

---

## What it does

AI Orchestrator gives you a **song**: intro, verses, choruses, bridge and ending, with each instrument playing its own part and the parts listening to each other.

- **Whole songs, not loops.** A song structure from 4 to 128 bars, with sections that build, breathe and resolve.
- **Four takes every time.** Each generation offers four different arrangements of your idea. You can listen to the first one while the others are being written.
- **Quick.** On an NVIDIA RTX 5070 Laptop GPU, a full multi-track take is ready in a few seconds.
- **Runs on your computer.** No subscription, no cloud, no internet connection.
- **Your music is yours.** Whatever you create with it is yours to use, release and sell.

### An arranger's approach

The goal is not just to generate notes, but to *arrange* them the way a careful arranger would:

- **Counter-melodies.** Strings, horns, winds and choir try to answer the main line rather than simply doubling the chords.
- **Smooth voice leading.** Parts aim to move gracefully from chord to chord, avoiding clashes and staying out of each other's way.
- **Genre-aware harmony,** with passing chords that add colour without getting in the way.
- **A sense of form.** Verses stay lighter, choruses lift, and the ending resolves.
- **A human feel.** Dynamics, phrasing, groove and sustain pedal, so the parts sound played rather than programmed.

---

## AI Orchestrator Link: the VST3 plugin

**AI Orchestrator Link** brings the arrangement into your DAW as live MIDI. It makes no sound of its own: it plays the take that is open in the app, in time with your DAW, and you send its MIDI output to Kontakt, Omnisphere or any other instrument.

- **Follows your DAW.** The take plays at the DAW's tempo and position, from bar 1 plus an optional **Offset**, once or in a **Loop**. Stop, cursor jumps and DAW cycles are handled, with no hanging notes.
- **Always the current take.** Change take, groove, a track or the export options in the app, and the plugin plays the new version within a fraction of a second. The app follows the DAW tempo while the plugin is running.
- **One MIDI channel per track** (drums on channel 10), so you can map each part to its own instrument in a multi-timbral setup, or filter one channel per track.
- **Performance data included:** notes, CC1, CC11, sustain pedal and pitch bend, with the groove and articulation options you chose. Mixer CCs (volume, pan, reverb) are not sent unless you turn them on, so your DAW mix stays as you set it.
- **Starts the app for you.** Open the plugin window and AI Orchestrator starts if it isn't running; **Open AI Orchestrator** brings it to the front.

**Install.** Tick *AI Orchestrator Link* in the installer: the plugin goes into your user VST3 folder (`%LOCALAPPDATA%\Programs\Common\VST3`). If you have the separate plugin zip, copy `AIOrchestratorLink.vst3` into your VST3 folder. Then rescan plugins in your DAW.

**Use it.**
- **Cubase:** load the Link as an instrument; create a MIDI track with input *AI Orchestrator Link – MIDI Out* and output your instrument, and turn on monitoring.
- **Reaper:** put the Link and your instrument in the same FX chain, or send its MIDI to another track.
- **Studio One:** on the instrument track, choose *AI Orchestrator Link* as input and turn on monitoring.
- **FL Studio:** set the Link's MIDI output port and the same input port on your instrument.
- **Ableton Live** does not route MIDI out of plugins: use drag & drop or Export MIDI instead.

Windows only, VST3, 64-bit.

---

## Features

**Genres.** Pop · Rock · Jazz · Blues · Electronic / House · Cinematic / Film · Ambient, with about 50 moods and feels, from *Romantic Ballad* to *Bossa Nova*, *Deep House* and *Epic Adventure*.

**Simple, musical controls.**

- **Melodic Density** adjusts generated phrases in every genre.
- **BPM** sets the song tempo below Generate. **Speed** adjusts playback independently.
- **Key** opens an interactive circle of fifths.
- **CREATIVITY:** from safe and polished to bolder and more adventurous.
- **HARMONY:** from simple triads to richer, jazzier colours.
- Seven scales and up to nine instruments: drums, bass, piano/keys, guitar, strings, brass/winds, synth, guitar answers and choir.

**Progression Editor.** Shape the harmony before the band plays: pick chords on the circle of fifths, add colours and slash basses, rearrange the song sections, and press **New ideas** to hear other progressions for your genre and mood.

<p align="center">
  <img src="assets/readme_2.jpg" alt="Progression Editor" width="88%" />
</p>

**Workflow.**

- **Projects** save takes, mixes and settings in a single .aio file.
- **Compare A/B** switches between takes at the current beat.
- Multi-track timeline with instrument choice, volume, mute, solo and lock for every part.
- **Regenerate unlocked tracks:** keep the parts you like and rewrite the rest, with Undo.
- **Right-click menu on every track:**
  - rewrite only 4 bars, 8 bars or a section;
  - reshape the part;
  - replace it with your own MIDI part.
- **Import your own melody** and hear a band arranged around it.
- **Groove:** As played, Tight, Laid-back, Pushed or Live drummer.
- Loop one take, or listen to all four back to back.
- Built-in SoundFont player, or load your own `.sf2`.
- **MIDI export** of the whole arrangement or of single tracks, with drag & drop, section markers, chord track, CC1 dynamics and articulation options.
- Your settings are remembered between sessions.

---

## Getting the most out of it

1. **Start from the harmony.** Open **Edit chords…**, try **New ideas** a few times, and pick a progression you like before generating.
2. **Compare takes.** Use F7 to switch between two takes. Lock your favourite parts in the selected take and regenerate the rest.
3. **Less is often more.** A ballad with piano, bass, strings and pad can sound better than a full band.
4. **Choose the right sounds.** Upright bass and vibraphone for jazz, nylon guitar for ballads, choir and flute for film.
5. **Fix, don't restart.** If one fill or one phrase is wrong, right-click it and rewrite just those bars instead of generating a new take.
6. **Try the Groove menu** before exporting: *Laid-back* for soul and hip-hop pockets, *Tight* for electronic music, *Live drummer* for rock and pop.
7. **Treat it as a draft.** Drag the MIDI into your DAW, keep the ideas you like, change what you don't, and play it with your own instruments.

---

## Under the hood (for the curious)

AI Orchestrator is a hybrid system: an **arranging engine** plans and polishes the song, and two **custom neural models** play the parts. Everything runs locally in a native Windows app, with GPU acceleration on NVIDIA cards.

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
    O["4 takes<br/>live playback · editing<br/>MIDI export"]
```

### The models

| | Band model | Pianist model |
| :--- | :--- | :--- |
| **What it does** | Writes the ensemble part by part: drums, bass, guitars, strings, brass and winds, synths and choir | Plays the keyboard part with two hands: comping, voicings, fills and runs |
| **Architecture** | Llama-style decoder-only transformer, trained from scratch: about 71.5 M parameters, 10 layers, 4,096-token context | The band model specialised into a pianist through LoRA fine-tuning, then merged |
| **Vocabulary** | A compact symbolic music language of 489 tokens: timing, pitch, duration, velocity, instrument role, song section and chord | Same language, keyboard part only |
| **Conditioned on** | Style, arrangement personality, key, tempo, song section and the chord of every bar | The same, plus the band's harmony |
| **Inference** | Native llama.cpp (GGUF), CUDA on NVIDIA GPUs with CPU fallback | Same engine. Several candidates are generated and the most musical one is kept, then a playability check makes every chord fit two real hands |

These are small models: fast enough to run on an ordinary laptop.

### Training data

- **The author's own keyboard performances and piano parts.** The pianist model learned from songs played by the author and from piano parts the author wrote for specific genres (rock among them): real voicings, comping rhythms and fills. Melodies were removed from the songs, so it learns how to *accompany*, and every passage was transposed to all twelve keys.
- **The author's own arranging rules.** The band model learned from about 65,000 arrangement sequences across 13 styles, written by AI Orchestrator's own arranging engines, which encode the author's rules for song form, voicings, grooves and counterpoint.
- **Real drummers.** Drum grooves from the **Groove MIDI Dataset**, performed by ten drummers on an electronic kit.
- **Public-domain scores.** Classical and Baroque scores from **PDMX**, filtered to public-domain composers only.

Only sources that allow commercial use were used: no commercial MIDI collections and no output from other AI models.

### Why a hybrid?

Purely neural generation tends to drift out of key, repeat the same few bars and pile every instrument into the same register. AI Orchestrator gives the models a plan to follow (form, harmony, roles and ranges) and then checks their work the way an arranger would.

---

## What's next

Planned:

- **A full plugin version** of AI Orchestrator, working entirely inside the DAW.
- **Better models** and better arrangements.
- **More genres** and more moods within each genre.

Updates will be published in the [Releases](https://github.com/maurizioorani/AiOrchestrator/releases) section.

---

## Requirements

| | Minimum | Recommended |
| :--- | :--- | :--- |
| **System** | Windows 10, 64-bit | Windows 11, 64-bit |
| **Graphics** | Not required: runs on the CPU, more slowly | NVIDIA GeForce RTX with an up-to-date driver |
| **Memory** | 8 GB RAM | 16 GB RAM |
| **Disk** | about 2.2 GB for the app, plus space for the installer and your projects | SSD |

No other software to install and no internet connection needed.

---

## Get started

1. Download **AIOrchestrator-Setup** from the [latest release](https://github.com/maurizioorani/AiOrchestrator/releases/latest) and run it. No administrator rights are needed.
2. Check that the installer came from the official release page. The installer is unsigned.
3. Open **AI Orchestrator**, choose your genre and mood, and press **GENERATE**.

---

## Feedback

If the app ever closes unexpectedly, it writes a crash report to `%TEMP%\AIOrchestrator_crash.log`. Attaching it to an issue helps fix the problem quickly.

Bug reports, musical opinions and feature ideas are all very welcome: [open an issue](https://github.com/maurizioorani/AiOrchestrator/issues). If you can, mention the genre, mood and settings you used, and attach the exported MIDI: it helps a lot.

---

## License

AI Orchestrator is proprietary software: see [LICENSE](LICENSE). The music you create with it is yours. Third-party components and training-data credits are listed in the license file.

Training data credits: PDMX (Long, Novack, Berg-Kirkpatrick, McAuley, 2024) and Groove MIDI Dataset (Gillick, Roberts, Engel, Eck, Bamman, ICML 2019, © Google LLC), both licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
