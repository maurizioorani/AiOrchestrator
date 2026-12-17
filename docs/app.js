// AI Orchestrator 1.5 — Interactive Studio Showcase Script
(() => {
  'use strict';

  // Update this URL once your GitHub repository & v1.5 Release are live:
  const GITHUB_RELEASE_BASE = 'https://github.com/maurizioorani/AiOrchestrator/releases/download/v1.5.2';

  if (GITHUB_RELEASE_BASE) {
    const std = document.getElementById('dlStandardBtn');
    const lite = document.getElementById('dlLiteBtn');
    if (std) std.href = `${GITHUB_RELEASE_BASE}/AIOrchestrator-Setup-1.5.2.exe`;
    if (lite) lite.href = `${GITHUB_RELEASE_BASE}/AIOrchestrator-Setup-1.5.2-Lite.exe`;
  }

  // Real precomputed waveform peaks from Live HQ Natural SoundFont GM renders
  const DEMOS = [
    {
      id: "jazz_midnight_quartet",
      title: "Midnight Quartet",
      genre: "Jazz Swing",
      filter: "jazz",
      bpm: 137,
      bars: 32,
      isNew: true,
      duration: 58.78,
      instruments: "Elec Piano \u00b7 Upright Bass \u00b7 Jazz Guitar \u00b7 Trumpet \u00b7 Vibraphone \u00b7 Slow Strings \u00b7 Drums",
      mp3: "demos/jazz_midnight_quartet.mp3",
      mid: "demos/jazz_midnight_quartet.mid",
      peaks: [0.48, 0.447, 0.242, 0.538, 0.497, 0.535, 0.48, 0.293, 0.429, 0.558, 0.417, 0.553, 0.667, 0.404, 0.429, 0.159, 0.54, 0.194, 0.475, 0.583, 0.396, 0.404, 0.434, 0.508, 0.422, 0.371, 0.518, 0.417, 0.386, 0.467, 0.449, 0.465, 0.449, 0.417, 0.482, 0.452, 0.558, 0.485, 0.682, 0.543, 0.429, 0.551, 0.429, 0.356, 0.523, 0.492, 0.404, 0.422, 0.422, 0.513, 0.624, 0.694, 0.619, 0.414, 0.558, 0.518, 0.439, 0.596, 0.384, 0.636, 0.553, 0.432, 0.533, 0.49, 0.505, 0.447, 0.568, 0.457, 0.535, 0.46, 0.485, 0.384, 0.386, 0.424, 0.381, 0.593, 0.442, 0.609, 0.659, 0.545, 0.674, 0.578, 0.467, 0.71, 0.843, 0.955, 0.737, 0.662, 0.631, 0.434, 0.803, 0.833, 0.662, 0.763, 0.715, 0.96, 0.735, 1.0, 0.548, 0.457, 0.636, 0.793, 0.492, 0.283, 0.23, 0.116, 0.06, 0.06, 0.06, 0.06]
    },
    {
      id: "rock_anthemic_overdrive",
      title: "Anthemic Overdrive",
      genre: "Driving Rock",
      filter: "rock",
      bpm: 128,
      bars: 32,
      isNew: true,
      duration: 62.74,
      instruments: "Grand Piano \u00b7 Electric Bass \u00b7 Distortion Guitar \u00b7 Rock Organ \u00b7 Trumpet \u00b7 Slow Strings \u00b7 Drums",
      mp3: "demos/rock_anthemic_overdrive.mp3",
      mid: "demos/rock_anthemic_overdrive.mid",
      peaks: [0.106, 0.082, 0.08, 0.131, 0.142, 0.129, 0.374, 0.264, 0.18, 0.374, 0.523, 0.323, 0.412, 0.51, 0.507, 0.595, 0.454, 0.591, 0.595, 0.499, 0.457, 0.445, 0.497, 0.497, 0.478, 0.451, 0.661, 0.542, 0.501, 0.517, 0.46, 0.534, 0.497, 0.517, 0.455, 0.547, 0.592, 0.454, 0.401, 0.754, 0.695, 0.724, 0.874, 0.819, 0.622, 0.823, 0.81, 0.49, 0.783, 0.705, 0.71, 0.405, 0.69, 0.708, 0.591, 0.876, 0.879, 0.614, 0.718, 0.759, 0.622, 0.78, 0.583, 0.839, 0.578, 0.655, 0.622, 0.376, 0.509, 0.649, 0.398, 0.671, 0.592, 0.522, 0.526, 0.375, 0.603, 0.448, 0.727, 0.693, 0.599, 0.787, 0.598, 1.0, 0.846, 0.792, 0.825, 0.772, 0.726, 0.792, 0.739, 0.588, 0.797, 0.718, 0.924, 0.819, 0.897, 0.868, 0.724, 0.907, 0.864, 0.796, 0.435, 0.537, 0.341, 0.266, 0.135, 0.108, 0.083, 0.089]
    },
    {
      id: "electronic_neon_pulse",
      title: "Neon Pulse",
      genre: "Electronic Synthwave",
      filter: "electronic",
      bpm: 104,
      bars: 32,
      isNew: true,
      duration: 76.32,
      instruments: "DX Piano \u00b7 Synth Bass \u00b7 Clean Guitar \u00b7 Polysynth \u00b7 Synth Brass \u00b7 Saw Lead \u00b7 Drums",
      mp3: "demos/electronic_neon_pulse.mp3",
      mid: "demos/electronic_neon_pulse.mid",
      peaks: [0.425, 0.361, 0.169, 0.376, 0.298, 0.356, 0.431, 0.478, 0.453, 0.464, 0.625, 0.622, 0.558, 0.597, 0.755, 0.539, 0.603, 0.625, 0.67, 0.592, 0.607, 0.669, 0.403, 0.648, 0.7, 0.631, 0.854, 0.524, 0.927, 0.861, 0.689, 0.912, 0.594, 0.558, 0.519, 0.543, 0.846, 0.549, 0.757, 0.811, 0.625, 0.83, 0.625, 1.0, 0.858, 0.64, 0.566, 0.504, 0.569, 0.695, 0.607, 0.693, 0.985, 0.901, 0.875, 0.934, 0.846, 0.691, 0.861, 0.839, 0.543, 0.904, 0.605, 0.921, 0.727, 0.768, 0.904, 0.427, 0.73, 0.833, 0.745, 0.933, 0.678, 0.828, 0.916, 0.861, 0.865, 0.537, 0.779, 0.843, 0.757, 0.934, 0.807, 0.865, 0.946, 0.76, 0.846, 0.71, 0.957, 0.946, 0.667, 0.777, 0.581, 0.798, 0.738, 0.545, 0.852, 0.713, 0.931, 0.828, 0.713, 0.912, 0.699, 0.826, 0.358, 0.088, 0.071, 0.06, 0.06, 0.06]
    },
    {
      id: "cinematic_golden_horizon",
      title: "Golden Horizon",
      genre: "Cinematic / Film",
      filter: "cinematic",
      bpm: 92,
      bars: 32,
      isNew: true,
      duration: 85.96,
      instruments: "Elec Piano \u00b7 Acoustic Bass \u00b7 Nylon Guitar \u00b7 Violin \u00b7 Trumpet \u00b7 Warm Pad \u00b7 Choir \u00b7 Drums",
      mp3: "demos/cinematic_golden_horizon.mp3",
      mid: "demos/cinematic_golden_horizon.mid",
      peaks: [0.224, 0.147, 0.06, 0.221, 0.094, 0.158, 0.194, 0.115, 0.085, 0.079, 0.413, 0.205, 0.085, 0.232, 0.095, 0.153, 0.225, 0.11, 0.174, 0.067, 0.218, 0.188, 0.166, 0.418, 0.092, 0.18, 0.224, 0.104, 0.174, 0.071, 0.241, 0.216, 0.09, 0.245, 0.11, 0.223, 0.438, 0.099, 0.19, 0.071, 0.237, 0.188, 0.102, 0.244, 0.102, 0.221, 0.23, 0.118, 0.22, 0.071, 0.397, 0.184, 0.105, 0.257, 0.132, 0.208, 0.329, 0.157, 0.174, 0.075, 0.33, 0.233, 0.125, 0.438, 0.093, 0.188, 0.359, 0.231, 0.28, 0.206, 0.673, 0.475, 0.352, 0.624, 0.444, 0.416, 0.543, 0.375, 0.425, 0.38, 0.344, 0.362, 0.258, 0.611, 0.38, 0.398, 0.61, 0.246, 0.442, 0.366, 0.651, 0.505, 0.292, 0.425, 0.266, 0.406, 0.643, 0.366, 0.405, 0.347, 0.603, 0.457, 0.247, 1.0, 0.173, 0.212, 0.15, 0.06, 0.06, 0.06]
    },
    {
      id: "cinematic_shadow_overture",
      title: "Shadow Overture",
      genre: "Dark Cinematic",
      filter: "cinematic",
      bpm: 86,
      bars: 32,
      isNew: true,
      duration: 91.79,
      instruments: "Elec Piano \u00b7 Cello \u00b7 Jazz Guitar \u00b7 Strings \u00b7 Clarinet \u00b7 Warm Pad \u00b7 Choir \u00b7 Drums",
      mp3: "demos/cinematic_shadow_overture.mp3",
      mid: "demos/cinematic_shadow_overture.mid",
      peaks: [0.375, 0.188, 0.081, 0.194, 0.093, 0.226, 0.072, 0.082, 0.091, 0.125, 0.245, 0.265, 0.198, 0.359, 0.114, 0.166, 0.19, 0.1, 0.229, 0.096, 0.094, 0.099, 0.115, 0.238, 0.204, 0.229, 1.0, 0.316, 0.42, 0.352, 0.613, 0.454, 0.284, 0.645, 0.371, 0.511, 0.58, 0.331, 0.423, 0.342, 0.73, 0.484, 0.385, 0.644, 0.416, 0.529, 0.641, 0.283, 0.395, 0.399, 0.653, 0.458, 0.281, 0.428, 0.122, 0.241, 0.203, 0.127, 0.19, 0.11, 0.195, 0.212, 0.113, 0.223, 0.142, 0.202, 0.351, 0.16, 0.195, 0.125, 0.169, 0.212, 0.112, 0.176, 0.144, 0.202, 0.324, 0.204, 0.158, 0.47, 0.864, 0.447, 0.401, 0.606, 0.493, 0.47, 0.686, 0.435, 0.469, 0.401, 0.622, 0.446, 0.373, 0.752, 0.513, 0.446, 0.674, 0.463, 0.507, 0.364, 0.663, 0.36, 0.545, 0.724, 0.229, 0.219, 0.205, 0.106, 0.06, 0.06]
    },
    {
      id: "ambient_sunrise_drift",
      title: "Sunrise Drift",
      genre: "Ambient · Lydian",
      filter: "ambient",
      bpm: 70,
      bars: 32,
      isNew: true,
      duration: 112.65,
      instruments: "Grand Piano · Harmonics Guitar · New Age Pad · Rhodes Loops · Warm Pad · Voices · Drums",
      mp3: "demos/ambient_sunrise_drift.mp3",
      mid: "demos/ambient_sunrise_drift.mid",
      peaks: [0.116, 0.165, 0.168, 0.225, 0.26, 0.246, 0.271, 0.317, 0.291, 0.246, 0.297, 0.307, 0.305, 0.286, 0.213, 0.237, 0.282, 0.276, 0.307, 0.284, 0.319, 0.306, 0.24, 0.35, 0.331, 0.356, 0.321, 0.259, 0.26, 0.247, 0.236, 0.347, 0.39, 0.403, 0.324, 0.523, 0.453, 0.338, 0.436, 0.326, 0.311, 0.459, 0.298, 0.361, 0.364, 0.611, 0.607, 0.516, 0.337, 0.383, 0.461, 0.475, 0.367, 0.477, 0.774, 0.427, 0.678, 0.768, 0.887, 0.746, 0.978, 0.989, 0.646, 0.836, 0.888, 0.757, 0.658, 0.904, 0.686, 0.589, 0.894, 0.851, 0.815, 0.652, 1.0, 0.945, 0.807, 0.945, 0.872, 0.708, 0.524, 0.321, 0.245, 0.576, 0.4, 0.341, 0.312, 0.506, 0.405, 0.252, 0.308, 0.458, 0.241, 0.161, 0.315, 0.298, 0.238, 0.428, 0.384, 0.307, 0.55, 0.312, 0.204, 0.258, 0.288, 0.247, 0.155, 0.076, 0.06, 0.06]
    },
    {
      id: "pop_french_horn",
      title: "Golden Pop Anthem",
      genre: "Pop / French Horn",
      filter: "pop",
      bpm: 96,
      bars: 32,
      isNew: false,
      duration: 82.81,
      instruments: "Grand Piano \u00b7 Pick Bass \u00b7 Clean Guitar \u00b7 Slow Strings \u00b7 French Horn \u00b7 Warm Pad \u00b7 Voices \u00b7 Drums",
      mp3: "demos/pop_french_horn.mp3",
      mid: "demos/pop_french_horn.mid",
      peaks: [0.309, 0.219, 0.27, 0.389, 0.313, 0.358, 0.471, 0.378, 0.385, 0.383, 0.49, 0.331, 0.428, 0.45, 0.408, 0.374, 0.504, 0.514, 0.374, 0.466, 0.434, 0.406, 0.454, 0.525, 0.443, 0.329, 0.471, 0.334, 0.348, 0.467, 0.543, 0.297, 0.503, 0.487, 0.336, 0.606, 0.586, 0.438, 0.393, 0.823, 0.577, 0.66, 0.695, 0.817, 1.0, 0.638, 0.824, 0.614, 0.755, 0.573, 0.559, 0.619, 0.708, 0.658, 0.729, 0.636, 0.477, 0.612, 0.614, 0.605, 0.58, 0.508, 0.618, 0.632, 0.55, 0.561, 0.463, 0.397, 0.53, 0.503, 0.432, 0.529, 0.629, 0.654, 0.382, 0.42, 0.51, 0.45, 0.428, 0.9, 0.752, 0.61, 0.648, 0.96, 0.756, 0.733, 0.922, 0.795, 1.0, 0.639, 0.592, 0.586, 0.612, 0.692, 0.627, 0.593, 0.532, 0.602, 0.683, 0.675, 0.685, 0.616, 0.934, 0.686, 0.676, 0.522, 0.391, 0.085, 0.08, 0.06]
    },
    {
      id: "pop_velvet_horizon",
      title: "Velvet Horizon",
      genre: "Romantic Pop",
      filter: "pop",
      bpm: 93,
      bars: 32,
      isNew: false,
      duration: 85.41,
      instruments: "Grand Piano \u00b7 Electric Bass \u00b7 Clean Guitar \u00b7 Strings \u00b7 Flute \u00b7 Warm Pad \u00b7 Voices \u00b7 Drums",
      mp3: "demos/pop_velvet_horizon.mp3",
      mid: "demos/pop_velvet_horizon.mid",
      peaks: [0.391, 0.395, 0.26, 0.525, 0.227, 0.454, 0.574, 0.414, 0.504, 0.423, 0.551, 0.472, 0.369, 0.458, 0.358, 0.332, 0.605, 0.388, 0.319, 0.485, 0.485, 0.457, 0.385, 0.446, 0.415, 0.398, 0.525, 0.415, 0.44, 0.495, 0.375, 0.499, 0.439, 0.619, 0.494, 0.397, 0.442, 0.633, 0.419, 0.843, 0.645, 0.657, 0.686, 0.796, 0.704, 0.821, 0.718, 0.678, 0.861, 0.84, 0.655, 0.711, 0.736, 0.549, 0.411, 0.289, 0.656, 0.375, 0.45, 0.532, 0.399, 0.46, 0.348, 0.52, 0.389, 0.377, 0.471, 0.482, 0.389, 0.458, 0.35, 0.418, 0.521, 0.391, 0.258, 0.473, 0.478, 0.574, 0.685, 0.674, 0.874, 0.843, 0.678, 0.839, 0.792, 0.84, 0.928, 0.879, 0.756, 0.897, 0.845, 0.704, 0.775, 0.85, 0.678, 1.0, 0.789, 0.814, 0.818, 0.82, 0.866, 0.707, 0.753, 0.834, 0.47, 0.518, 0.275, 0.06, 0.06, 0.06]
    },
    {
      id: "pop_acoustic_sunset",
      title: "Acoustic Sunset",
      genre: "Nylon Ballad",
      filter: "pop",
      bpm: 86,
      bars: 32,
      isNew: false,
      duration: 92.16,
      instruments: "Elec Piano \u00b7 Electric Bass \u00b7 Nylon Guitar \u00b7 Slow Strings \u00b7 French Horn \u00b7 Warm Pad \u00b7 Voices \u00b7 Drums",
      mp3: "demos/pop_acoustic_sunset.mp3",
      mid: "demos/pop_acoustic_sunset.mid",
      peaks: [0.408, 0.182, 0.318, 0.519, 0.372, 0.405, 0.479, 0.35, 0.323, 0.377, 0.357, 0.428, 0.464, 0.435, 0.431, 0.351, 0.564, 0.465, 0.273, 0.401, 0.48, 0.34, 0.425, 0.452, 0.425, 0.534, 0.437, 0.393, 0.33, 0.487, 0.55, 0.288, 0.495, 0.541, 0.45, 0.428, 0.512, 0.497, 0.457, 0.675, 0.947, 0.494, 0.705, 0.694, 0.643, 0.653, 0.665, 0.656, 0.597, 0.764, 0.795, 0.809, 0.704, 0.459, 0.344, 0.372, 0.407, 0.299, 0.316, 0.425, 0.431, 0.386, 0.443, 0.497, 0.38, 0.308, 0.426, 0.448, 0.369, 0.497, 0.382, 0.261, 0.406, 0.461, 0.386, 0.341, 0.529, 0.512, 0.451, 0.971, 0.858, 0.671, 0.768, 0.746, 0.774, 0.798, 0.731, 0.851, 0.789, 0.829, 0.85, 0.751, 0.877, 0.706, 0.751, 0.751, 1.0, 0.755, 0.841, 0.811, 0.741, 0.829, 0.843, 0.717, 0.554, 0.546, 0.356, 0.06, 0.06, 0.06]
    },
    {
      id: "pop_warm_ballad",
      title: "Evening Lights",
      genre: "Pop Ballad",
      filter: "pop",
      bpm: 91,
      bars: 32,
      isNew: false,
      duration: 87.23,
      instruments: "Grand Piano \u00b7 Electric Bass \u00b7 Nylon Guitar \u00b7 Slow Strings \u00b7 Trumpet \u00b7 Warm Pad \u00b7 Voices \u00b7 Drums",
      mp3: "demos/pop_warm_ballad.mp3",
      mid: "demos/pop_warm_ballad.mid",
      peaks: [0.527, 0.148, 0.414, 0.536, 0.285, 0.437, 0.482, 0.317, 0.35, 0.348, 0.454, 0.419, 0.38, 0.525, 0.284, 0.446, 0.661, 0.376, 0.482, 0.605, 0.428, 0.185, 0.459, 0.443, 0.382, 0.437, 0.414, 0.278, 0.352, 0.585, 0.391, 0.188, 0.407, 0.711, 0.271, 0.449, 0.52, 0.428, 0.471, 0.786, 0.752, 0.597, 0.669, 0.671, 0.723, 0.641, 0.636, 0.743, 0.585, 0.718, 0.714, 0.599, 0.837, 0.898, 0.614, 0.692, 0.738, 0.605, 0.592, 0.899, 0.788, 0.561, 0.575, 0.896, 0.737, 0.549, 0.611, 0.405, 0.435, 0.536, 0.41, 0.512, 0.445, 0.608, 0.369, 0.388, 0.644, 0.425, 0.439, 0.86, 0.612, 0.639, 0.734, 1.0, 0.714, 0.619, 0.68, 0.787, 0.855, 0.85, 0.768, 0.751, 0.873, 0.692, 0.681, 0.804, 0.609, 0.824, 0.787, 0.68, 0.641, 0.571, 0.579, 0.87, 0.448, 0.464, 0.396, 0.06, 0.06, 0.06]
    },
    {
      id: "electronic_club_drive",
      title: "Club Drive",
      genre: "Electronic House",
      filter: "electronic",
      bpm: 128,
      bars: 32,
      isNew: false,
      duration: 62.74,
      instruments: "Polysynth \u00b7 Synth Bass \u00b7 Muted Guitar \u00b7 Synth Strings \u00b7 Square Lead \u00b7 Saw Lead \u00b7 Drums",
      mp3: "demos/electronic_club_drive.mp3",
      mid: "demos/electronic_club_drive.mid",
      peaks: [0.269, 0.06, 0.192, 0.268, 0.218, 0.254, 0.575, 0.551, 0.409, 0.634, 0.524, 0.442, 0.409, 0.587, 0.495, 0.395, 0.528, 0.474, 0.605, 0.576, 0.51, 0.309, 0.573, 0.618, 0.401, 0.619, 0.841, 0.617, 0.549, 0.86, 0.588, 0.529, 0.814, 0.779, 0.582, 0.486, 0.736, 0.557, 0.488, 0.681, 0.573, 0.494, 0.739, 0.558, 0.512, 0.41, 0.772, 0.505, 0.508, 0.746, 0.681, 0.73, 1.0, 0.723, 0.591, 0.842, 0.742, 0.566, 0.607, 0.854, 0.565, 0.478, 0.71, 0.635, 0.561, 0.799, 0.757, 0.606, 0.585, 0.875, 0.621, 0.636, 0.751, 0.695, 0.645, 0.716, 0.665, 0.555, 0.86, 0.713, 0.541, 0.467, 0.89, 0.668, 0.735, 0.938, 0.704, 0.813, 0.764, 0.809, 0.748, 0.838, 0.921, 0.615, 0.625, 0.802, 0.641, 0.679, 0.78, 0.675, 0.613, 0.784, 0.728, 0.407, 0.06, 0.06, 0.06, 0.06, 0.06, 0.06]
    },
    {
      id: "electronic_crystal_pulse",
      title: "Crystal Pulse",
      genre: "Deep Electronic",
      filter: "electronic",
      bpm: 124,
      bars: 32,
      isNew: false,
      duration: 64.42,
      instruments: "Polysynth \u00b7 Synth Bass \u00b7 Sweep Pad \u00b7 Crystal Pluck \u00b7 Drums",
      mp3: "demos/electronic_crystal_pulse.mp3",
      mid: "demos/electronic_crystal_pulse.mid",
      peaks: [0.418, 0.395, 0.423, 0.399, 0.403, 0.397, 0.413, 0.605, 0.505, 0.647, 0.572, 0.449, 0.587, 0.551, 0.67, 0.623, 0.534, 0.535, 0.525, 0.548, 0.563, 0.822, 0.753, 0.79, 0.747, 0.622, 0.664, 0.688, 0.775, 0.636, 0.697, 0.652, 0.824, 0.864, 0.734, 0.679, 0.711, 0.847, 0.854, 0.64, 0.79, 0.581, 0.736, 0.678, 0.699, 0.751, 0.606, 0.81, 0.648, 0.712, 0.718, 0.653, 0.658, 0.175, 0.14, 0.12, 0.108, 0.125, 0.129, 0.181, 0.152, 0.129, 0.121, 0.126, 0.103, 0.122, 0.208, 0.151, 0.167, 0.131, 0.14, 0.136, 0.527, 0.56, 0.74, 0.705, 0.564, 0.748, 0.622, 0.816, 0.876, 0.9, 0.64, 0.685, 0.691, 0.746, 0.893, 0.881, 1.0, 0.787, 0.716, 0.628, 0.633, 0.853, 0.729, 0.712, 0.949, 0.795, 0.802, 0.719, 0.742, 0.859, 0.943, 0.44, 0.365, 0.06, 0.06, 0.06, 0.06, 0.06]
    },
    {
      id: "jazz_blue_note_swing",
      title: "Blue Note Swing",
      genre: "Classic Jazz",
      filter: "jazz",
      bpm: 140,
      bars: 32,
      isNew: false,
      duration: 57.57,
      instruments: "Grand Piano \u00b7 Upright Bass \u00b7 Jazz Guitar \u00b7 Strings \u00b7 Trumpet \u00b7 Vibraphone \u00b7 Drums",
      mp3: "demos/jazz_blue_note_swing.mp3",
      mid: "demos/jazz_blue_note_swing.mid",
      peaks: [0.524, 0.408, 0.495, 0.684, 0.573, 0.527, 0.71, 0.658, 0.676, 0.677, 0.535, 0.489, 0.506, 0.567, 0.434, 0.517, 0.75, 0.559, 0.618, 0.874, 0.623, 0.458, 0.683, 0.733, 0.667, 0.929, 0.633, 0.712, 0.584, 0.817, 0.647, 0.618, 0.686, 0.585, 0.564, 0.65, 0.657, 0.58, 0.612, 0.7, 0.583, 0.534, 0.673, 0.637, 0.779, 0.733, 0.638, 0.554, 0.631, 0.692, 0.748, 0.891, 1.0, 0.601, 0.874, 0.648, 0.479, 0.544, 0.681, 0.646, 0.577, 0.578, 0.732, 0.602, 0.466, 0.634, 0.56, 0.455, 0.723, 0.621, 0.713, 0.48, 0.675, 0.634, 0.686, 0.646, 0.623, 0.598, 0.985, 0.522, 0.538, 0.666, 0.658, 0.646, 0.61, 0.609, 0.539, 0.801, 0.752, 0.64, 0.56, 0.75, 0.58, 0.44, 0.636, 0.638, 0.617, 0.533, 0.742, 0.628, 0.69, 0.767, 0.525, 0.466, 0.239, 0.115, 0.076, 0.081, 0.06, 0.06]
    },
    {
      id: "rock_classic_arena",
      title: "Classic Arena",
      genre: "Anthem Rock",
      filter: "rock",
      bpm: 128,
      bars: 32,
      isNew: false,
      duration: 62.74,
      instruments: "Grand Piano \u00b7 Pick Bass \u00b7 Distortion Guitar \u00b7 Strings \u00b7 Trumpet \u00b7 Rock Organ \u00b7 Drums",
      mp3: "demos/rock_classic_arena.mp3",
      mid: "demos/rock_classic_arena.mid",
      peaks: [0.566, 0.406, 0.562, 0.662, 0.596, 0.616, 0.606, 0.513, 0.403, 0.545, 0.564, 0.454, 0.468, 0.755, 0.597, 0.773, 0.846, 0.944, 0.697, 0.826, 0.873, 0.489, 0.846, 0.905, 0.613, 0.583, 0.672, 0.86, 0.911, 0.674, 0.851, 0.53, 0.816, 0.803, 0.607, 0.909, 0.582, 0.563, 0.541, 0.67, 0.572, 0.627, 0.667, 0.518, 0.444, 0.537, 0.502, 0.408, 0.535, 0.602, 0.649, 0.498, 0.637, 0.49, 0.483, 0.61, 0.673, 0.553, 0.68, 0.449, 0.5, 0.538, 0.544, 0.699, 0.459, 0.589, 0.327, 0.615, 0.241, 0.376, 0.627, 0.417, 0.598, 0.489, 0.529, 0.615, 0.459, 0.518, 0.834, 0.963, 0.565, 0.868, 0.772, 0.998, 0.841, 0.739, 1.0, 0.931, 0.742, 0.972, 0.643, 0.922, 0.853, 0.654, 0.794, 0.68, 0.872, 0.841, 0.766, 0.761, 0.709, 0.862, 0.52, 0.346, 0.257, 0.181, 0.06, 0.06, 0.06, 0.06]
    },
    {
      id: "jazz_midnight_ballad",
      title: "Midnight Ballad",
      genre: "Jazz Ballad",
      filter: "jazz",
      bpm: 66,
      bars: 32,
      isNew: true,
      duration: 119.33,
      instruments: "Grand Piano \u00b7 Upright Bass \u00b7 Jazz Guitar \u00b7 Slow Strings \u00b7 Alto Sax \u00b7 Vibraphone \u00b7 Brushes",
      mp3: "demos/jazz_midnight_ballad.mp3",
      mid: "demos/jazz_midnight_ballad.mid",
      peaks: [0.458, 0.382, 0.257, 0.545, 0.271, 0.507, 0.56, 0.439, 0.519, 0.256, 0.67, 0.542, 0.184, 0.627, 0.253, 0.421, 0.52, 0.333, 0.42, 0.237, 0.588, 0.534, 0.269, 0.518, 0.254, 0.37, 0.441, 0.341, 0.456, 0.129, 0.547, 0.476, 0.188, 0.607, 0.349, 0.53, 0.531, 0.441, 0.464, 0.183, 0.527, 0.436, 0.293, 0.549, 0.224, 0.394, 0.626, 0.489, 0.465, 0.221, 0.546, 0.347, 0.291, 0.531, 0.291, 0.522, 0.556, 0.535, 0.534, 0.335, 0.657, 0.267, 0.56, 0.594, 0.293, 0.447, 0.316, 0.561, 0.433, 0.267, 0.643, 0.332, 0.491, 0.588, 0.446, 0.442, 0.268, 0.572, 0.447, 0.291, 0.553, 0.355, 0.419, 0.509, 0.426, 0.473, 0.241, 0.78, 0.445, 0.229, 0.624, 0.323, 0.49, 0.437, 0.37, 0.405, 0.265, 0.468, 0.463, 0.216, 0.686, 0.282, 0.505, 1.0, 0.579, 0.219, 0.179, 0.06, 0.06, 0.06]
    },
    {
      id: "cinematic_epic_horizon",
      title: "Epic Horizon",
      genre: "Cinematic Orchestra",
      filter: "cinematic",
      bpm: 110,
      bars: 32,
      isNew: true,
      duration: 72.6,
      instruments: "Grand Piano \u00b7 Electric Bass \u00b7 Steel Guitar \u00b7 Cello \u00b7 Violin \u00b7 French Horn \u00b7 Choir \u00b7 Drums",
      mp3: "demos/cinematic_epic_horizon.mp3",
      mid: "demos/cinematic_epic_horizon.mid",
      peaks: [0.357, 0.236, 0.107, 0.307, 0.302, 0.152, 0.314, 0.203, 0.3, 0.329, 0.211, 0.213, 0.102, 0.354, 0.328, 0.193, 0.331, 0.173, 0.319, 0.321, 0.286, 0.336, 0.173, 0.325, 0.241, 0.142, 1.0, 0.57, 0.86, 0.735, 0.561, 0.669, 0.676, 0.784, 0.768, 0.612, 0.925, 0.542, 0.804, 0.632, 0.409, 0.67, 0.687, 0.647, 0.78, 0.655, 0.652, 0.633, 0.618, 0.653, 0.508, 0.701, 0.459, 0.35, 0.361, 0.3, 0.409, 0.367, 0.328, 0.548, 0.299, 0.384, 0.466, 0.439, 0.279, 0.187, 0.408, 0.272, 0.238, 0.362, 0.172, 0.291, 0.332, 0.253, 0.339, 0.124, 0.347, 0.515, 0.448, 0.996, 0.715, 0.798, 0.68, 0.606, 0.669, 0.734, 0.63, 0.654, 0.627, 0.901, 0.814, 0.534, 0.724, 0.488, 0.958, 0.806, 0.685, 0.772, 0.735, 0.905, 0.669, 0.647, 0.653, 0.391, 0.331, 0.248, 0.06, 0.06, 0.06, 0.06]
    }
  ];

  // ── Audio Player State ──
  const audio = document.getElementById('audioEl');
  const canvas = document.getElementById('waveformCanvas');
  const waveWrap = document.getElementById('waveformWrap');
  const waveTooltip = document.getElementById('waveTooltip');
  const ctx = canvas.getContext('2d');
  const playBtn = document.getElementById('playBtn');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const volSlider = document.getElementById('volumeSlider');
  const dlMidiBtn = document.getElementById('downloadMidiBtn');
  const lcdTitle = document.getElementById('lcdTitle');
  const lcdGenre = document.getElementById('lcdGenre');
  const lcdTempo = document.getElementById('lcdTempo');
  const lcdTime = document.getElementById('lcdTime');
  const trackGrid = document.getElementById('trackGrid');

  let currentIndex = 0;
  let rafId = null;
  let hoverFrac = null;

  function triggerLcdCue() {
    [lcdTitle, lcdGenre, lcdTempo, lcdTime].forEach((el) => {
      el.classList.remove('led-cue');
      void el.offsetWidth;
      el.classList.add('led-cue');
    });
  }

  function fmtTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) sec = 0;
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function renderTrackCards() {
    trackGrid.innerHTML = '';
    DEMOS.forEach((demo, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'track-card' + (idx === currentIndex ? ' active' : '');
      btn.dataset.index = String(idx);
      btn.dataset.filter = demo.filter;
      btn.innerHTML = `
        <div class="track-main">
          <div class="track-title-row">
            <span class="track-title">${demo.title}</span>
            ${demo.isNew ? '<span class="track-new">v1.5</span>' : ''}
            <span class="track-genre">${demo.genre}</span>
          </div>
          <div class="track-instruments">${demo.instruments}</div>
        </div>
        <div class="track-meta">
          <span class="eq-bars" aria-hidden="true"><span></span><span></span><span></span></span>
          <span>${demo.bpm} BPM · ${fmtTime(demo.duration)}</span>
        </div>
      `;
      btn.addEventListener('click', () => {
        if (idx === currentIndex) {
          togglePlay();
        } else {
          loadTrack(idx, true);
        }
      });
      trackGrid.appendChild(btn);
    });
  }

  function updateCardStates() {
    const playing = !audio.paused && !audio.ended;
    trackGrid.querySelectorAll('.track-card').forEach((card) => {
      const idx = Number(card.dataset.index);
      card.classList.toggle('active', idx === currentIndex);
      card.classList.toggle('playing', idx === currentIndex && playing);
    });
    playBtn.textContent = playing ? '⏸ Pause' : '▶ Play';
    playBtn.setAttribute('aria-label', playing ? 'Pause demo' : 'Play demo');
  }

  function drawWaveform() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(240, Math.floor(rect.width));
    const h = Math.max(64, Math.floor(rect.height));
    if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
      canvas.width = w * dpr;
      canvas.height = h * dpr;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const demo = DEMOS[currentIndex];
    const peaks = demo.peaks;
    const dur = audio.duration || demo.duration || 1;
    const progress = Math.max(0, Math.min(1, (audio.currentTime || 0) / dur));
    canvas.setAttribute('aria-valuenow', String(Math.round(progress * 100)));

    const n = peaks.length;
    const gap = 2;
    const barW = Math.max(2, (w - gap * (n - 1)) / n);
    const midY = h / 2;

    // Subtle center baseline
    ctx.fillStyle = 'rgba(148, 163, 184, 0.14)';
    ctx.fillRect(0, midY - 0.5, w, 1);

    for (let i = 0; i < n; i++) {
      const x = i * (barW + gap);
      const frac = i / n;
      const barH = Math.max(4, peaks[i] * (h - 14));
      const y = midY - barH / 2;
      if (frac <= progress) {
        const grad = ctx.createLinearGradient(0, y, 0, y + barH);
        grad.addColorStop(0, '#67e8f9');
        grad.addColorStop(1, '#14b8a6');
        ctx.fillStyle = grad;
      } else {
        ctx.fillStyle = 'rgba(148, 163, 184, 0.30)';
      }
      ctx.beginPath();
      ctx.roundRect(x, y, barW, barH, 2);
      ctx.fill();
    }

    // Hover ghost cursor
    if (hoverFrac !== null) {
      const hx = hoverFrac * w;
      ctx.fillStyle = 'rgba(103, 232, 249, 0.45)';
      ctx.fillRect(hx - 0.5, 4, 1, h - 8);
    }

    // Playhead cursor
    const px = progress * w;
    ctx.fillStyle = '#fbbf24';
    ctx.fillRect(px - 1, 2, 2, h - 4);

    // Subtle reactive glow behind the waveform synced to active audio peak
    if (waveWrap) {
      const playing = !audio.paused && !audio.ended;
      waveWrap.classList.toggle('is-playing', playing);
      if (playing) {
        const pIdx = Math.min(n - 1, Math.floor(progress * n));
        const glow = (0.06 + (peaks[pIdx] || 0.2) * 0.16).toFixed(3);
        waveWrap.style.setProperty('--audio-glow', glow);
      }
    }
  }

  function updateTimeDisplay() {
    const demo = DEMOS[currentIndex];
    const dur = Number.isFinite(audio.duration) ? audio.duration : demo.duration;
    lcdTime.textContent = `${fmtTime(audio.currentTime)} / ${fmtTime(dur)}`;
  }

  function tick() {
    updateTimeDisplay();
    drawWaveform();
    if (!audio.paused && !audio.ended) {
      rafId = requestAnimationFrame(tick);
    } else {
      rafId = null;
    }
  }

  function loadTrack(idx, autoPlay) {
    currentIndex = (idx + DEMOS.length) % DEMOS.length;
    const demo = DEMOS[currentIndex];
    audio.src = demo.mp3;
    audio.volume = Number(volSlider.value);
    lcdTitle.textContent = demo.title;
    lcdGenre.textContent = demo.genre;
    lcdTempo.textContent = `${demo.bpm} BPM · ${demo.bars} Bars`;
    lcdTime.textContent = `00:00 / ${fmtTime(demo.duration)}`;
    dlMidiBtn.href = demo.mid;
    dlMidiBtn.setAttribute('download', `${demo.id}.mid`);
    updateCardStates();
    drawWaveform();
    if (autoPlay) {
      triggerLcdCue();
      audio.play().catch(() => {});
    }
  }

  function togglePlay() {
    if (audio.paused) {
      audio.play().catch(() => {});
    } else {
      audio.pause();
    }
  }

  playBtn.addEventListener('click', togglePlay);
  prevBtn.addEventListener('click', () => loadTrack(currentIndex - 1, !audio.paused));
  nextBtn.addEventListener('click', () => loadTrack(currentIndex + 1, !audio.paused));

  volSlider.addEventListener('input', () => {
    audio.volume = Number(volSlider.value);
  });

  audio.addEventListener('play', () => {
    updateCardStates();
    if (!rafId) rafId = requestAnimationFrame(tick);
  });
  audio.addEventListener('pause', () => {
    updateCardStates();
    drawWaveform();
  });
  audio.addEventListener('ended', () => {
    loadTrack(currentIndex + 1, true);
  });
  audio.addEventListener('loadedmetadata', updateTimeDisplay);

  // Waveform scrub (click + drag + keyboard arrows)
  function seekAtClientX(clientX) {
    const rect = canvas.getBoundingClientRect();
    const frac = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    const dur = Number.isFinite(audio.duration) ? audio.duration : DEMOS[currentIndex].duration;
    audio.currentTime = frac * dur;
    updateTimeDisplay();
    drawWaveform();
  }

  let draggingWave = false;
  canvas.addEventListener('pointerdown', (e) => {
    draggingWave = true;
    canvas.setPointerCapture(e.pointerId);
    seekAtClientX(e.clientX);
  });
  canvas.addEventListener('pointermove', (e) => {
    const rect = canvas.getBoundingClientRect();
    hoverFrac = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    if (waveTooltip && waveWrap) {
      const wrapRect = waveWrap.getBoundingClientRect();
      const dur = Number.isFinite(audio.duration) ? audio.duration : DEMOS[currentIndex].duration;
      waveTooltip.textContent = fmtTime(hoverFrac * dur);
      const clampedX = Math.max(28, Math.min(wrapRect.width - 28, e.clientX - wrapRect.left));
      waveTooltip.style.left = `${clampedX}px`;
      waveTooltip.classList.add('visible');
    }
    if (draggingWave) seekAtClientX(e.clientX);
    else drawWaveform();
  });
  canvas.addEventListener('pointerleave', () => {
    hoverFrac = null;
    if (waveTooltip) waveTooltip.classList.remove('visible');
    drawWaveform();
  });
  canvas.addEventListener('pointerup', () => { draggingWave = false; });
  canvas.addEventListener('keydown', (e) => {
    const dur = Number.isFinite(audio.duration) ? audio.duration : DEMOS[currentIndex].duration;
    if (e.key === 'ArrowRight') {
      audio.currentTime = Math.min(dur, audio.currentTime + 5);
      updateTimeDisplay(); drawWaveform();
    } else if (e.key === 'ArrowLeft') {
      audio.currentTime = Math.max(0, audio.currentTime - 5);
      updateTimeDisplay(); drawWaveform();
    } else if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      togglePlay();
    }
  });

  // Genre filter pills
  document.querySelectorAll('.filter-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('.filter-pill').forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      const filter = pill.dataset.filter;
      trackGrid.querySelectorAll('.track-card').forEach((card) => {
        card.classList.toggle('hidden', filter !== 'all' && card.dataset.filter !== filter);
      });
    });
  });

  // Hero "Listen" button smoothly scrolls and starts audio
  const heroListenBtn = document.getElementById('heroListenBtn');
  if (heroListenBtn) {
    heroListenBtn.addEventListener('click', () => {
      if (audio.paused) audio.play().catch(() => {});
    });
  }

  window.addEventListener('resize', drawWaveform);

  // ── Interactive Studio Tour Tabs ──
  const TOUR_DATA = {
    hero: {
      src: 'assets/readme_hero_15.jpg?v=153b',
      title: 'Multi-Window Dark Studio',
      desc: 'Keep your multi-track arrangement timeline, Progression Editor, and Piano Roll open side by side. Changes to chords, notes, and MIDI CC curves sync live without stopping playback.',
      bullets: [
        'Sidebar-free wide timeline with per-track lock, volume, mute/solo, and one-click trash delete',
        'Unified top hardware transport plate welding the Blue-LED LCD directly above Play, Pause, Stop, and Take Loop',
        'Dynamic emerald GENERATE SONG ↔ amber REGENERATE button whenever any track is locked'
      ]
    },
    main: {
      src: 'assets/readme_main_15.png?v=153b',
      title: 'Main Timeline & Per-Track LED MIDI Lanes',
      desc: 'Every instrument gets its own dedicated color-coded DAW lane with glossy LED MIDI regions — zero overlapping note clutter. Choose an Ensemble preset on the left and audition 4 distinct takes seamlessly.',
      bullets: [
        'Per-track Logic-style MIDI regions with individual pitch scaling, LED indicators, lock, volume, mute/solo, and one-click delete',
        '8 curated Ensemble checkboxes (Full Band, Acoustic/Folk, Orchestra/Film, Jazz Combo, Ambient/Ethereal, Electronic/Synth, Piano & Strings)',
        'Unified top hardware transport plate + View menu with High-DPI scaling & window presets'
      ]
    },
    pianoroll: {
      src: 'assets/readme_pianoroll_15.png?v=153b',
      title: 'Piano Roll, Regenerate & MIDI CC Pencil',
      desc: 'Double-click any track lane to open the ultra-lightweight 50 FPS Piano Roll. Regenerate whole tracks or sections, apply articulations, and draw expressive CC1/CC11 curves live.',
      bullets: [
        'Built-in Regenerate button & organized Articulations menu (Sparser, Pad-like, Rhythmic, Register/Octave, Rewrite 4/8 bars or Section) with full Ctrl+Z Undo',
        'Automatic section-energy CC1 (ModWheel) & CC11 (Expression) on all melodic tracks + freehand Pencil & Shift+Drag ramps',
        '2-layer cached DWM blitting for silky-smooth 50 FPS playback even on CPU-only laptops'
      ]
    },
    chords: {
      src: 'assets/readme_chords_15.png',
      title: 'Dark Studio Progression Editor',
      desc: 'Shape your song structure and harmony visually before generating — or re-analyze and split individual bars into passing chords.',
      bullets: [
        'Interactive Circle of Fifths with live piano triad auditioning on click',
        'Split any bar into 2 or 3 passing chords for richer turnarounds and cinematic cadences',
        'Draggable Intro, Verse, Chorus, Bridge, and Outro section timeline up to 120+ bars'
      ]
    }
  };

  const tourImg = document.getElementById('tourImg');
  const tourShotBtn = document.getElementById('tourShotBtn');
  const tourTitle = document.getElementById('tourTitle');
  const tourDesc = document.getElementById('tourDesc');
  const tourBullets = document.getElementById('tourBullets');

  document.querySelectorAll('.tour-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.tour-tab').forEach((t) => t.setAttribute('aria-selected', 'false'));
      tab.setAttribute('aria-selected', 'true');
      const d = TOUR_DATA[tab.dataset.tour];
      if (!d) return;
      tourImg.src = d.src;
      tourImg.alt = d.title;
      tourShotBtn.dataset.lightboxSrc = d.src;
      tourShotBtn.dataset.lightboxTitle = d.title;
      tourTitle.textContent = d.title;
      tourDesc.textContent = d.desc;
      tourBullets.innerHTML = d.bullets.map((b) => `<li>${b}</li>`).join('');
    });
  });

  // ── Native Lightbox Dialog + Safari closedby fallback (Modern Web Guidance) ──
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxTitle = document.getElementById('lightboxTitle');

  document.querySelectorAll('[data-lightbox-src]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      lightboxImg.src = trigger.dataset.lightboxSrc;
      lightboxImg.alt = trigger.dataset.lightboxTitle || 'Studio Preview';
      lightboxTitle.textContent = trigger.dataset.lightboxTitle || 'Studio Preview';
      lightbox.showModal();
    });
  });

  if (!('closedBy' in HTMLDialogElement.prototype)) {
    lightbox.addEventListener('click', (event) => {
      if (event.target !== lightbox) return;
      const rect = lightbox.getBoundingClientRect();
      const inside =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;
      if (!inside) lightbox.close();
    });
  }

  // ── Copy SHA-256 buttons ──
  document.querySelectorAll('.copy-sha').forEach((btn) => {
    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(btn.dataset.sha);
        const orig = btn.textContent;
        btn.textContent = 'Copied';
        setTimeout(() => { btn.textContent = orig; }, 1400);
      } catch (_) {}
    });
  });

  // ── Subtle Studio Micro-Interactions ──
  // 1. Anodized cursor spotlight on cards
  document.querySelectorAll('.bento-card, .edge-pillar, .dl-card, .spec-item').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    });
  });

  // 2. Fallback scroll meter for browsers without CSS scroll-driven animations
  const scrollFill = document.getElementById('scrollMeterFill');
  if (scrollFill && !CSS.supports('animation-timeline: scroll()')) {
    const updateScroll = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollFill.style.transform = `scaleX(${Math.min(1, Math.max(0, window.scrollY / max))})`;
    };
    window.addEventListener('scroll', updateScroll, { passive: true });
    updateScroll();
  }

  // 3. Gentle compositor scroll-reveal (only when user allows motion)
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
    const targets = document.querySelectorAll('.audio-deck, .tour-stage, .edge-pillar, .compare-card, .bento-card, .dl-card');
    targets.forEach((el) => el.classList.add('reveal-ready'));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });
    targets.forEach((el) => io.observe(el));
  }

  // Initialize
  renderTrackCards();
  loadTrack(0, false);
})();
