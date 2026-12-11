import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";

const SAMPLE_RATE = 44100;
const OUT_DIR = path.join(process.cwd(), "public", "audio", "reels");
mkdirSync(OUT_DIR, { recursive: true });

function writeStereoWav(filePath, leftSamples, rightSamples) {
  const numSamples = leftSamples.length;
  const dataSize = numSamples * 4; // 2 channels * 2 bytes (16-bit PCM)
  const buffer = Buffer.alloc(44 + dataSize);

  buffer.write("RIFF", 0);
  buffer.writeUInt32LE(36 + dataSize, 4);
  buffer.write("WAVE", 8);
  buffer.write("fmt ", 12);
  buffer.writeUInt32LE(16, 16); // PCM chunk size
  buffer.writeUInt16LE(1, 20); // PCM format
  buffer.writeUInt16LE(2, 22); // Stereo
  buffer.writeUInt32LE(SAMPLE_RATE, 24);
  buffer.writeUInt32LE(SAMPLE_RATE * 4, 28); // Byte rate
  buffer.writeUInt16LE(4, 32); // Block align
  buffer.writeUInt16LE(16, 34); // Bits per sample
  buffer.write("data", 36);
  buffer.writeUInt32LE(dataSize, 40);

  for (let i = 0; i < numSamples; i++) {
    const l = Math.max(-1, Math.min(1, leftSamples[i]));
    const r = Math.max(-1, Math.min(1, rightSamples[i]));
    buffer.writeInt16LE(Math.round(l * 32767), 44 + i * 4);
    buffer.writeInt16LE(Math.round(r * 32767), 44 + i * 4 + 2);
  }

  writeFileSync(filePath, buffer);
}

function createBuffer(durationSec) {
  const len = Math.floor(durationSec * SAMPLE_RATE);
  return {
    left: new Float64Array(len),
    right: new Float64Array(len),
  };
}

// 1. Soft incoming WhatsApp-style pop (client message)
function generateClientPop() {
  const { left, right } = createBuffer(0.22);
  for (let i = 0; i < left.length; i++) {
    const t = i / SAMPLE_RATE;
    const env = Math.exp(-t * 28) * Math.min(1, t / 0.004);
    const freq = 520 + 380 * Math.exp(-t * 45);
    const sample = Math.sin(2 * Math.PI * freq * t) * 0.45 * env;
    left[i] = sample;
    right[i] = sample;
  }
  writeStereoWav(path.join(OUT_DIR, "pop-client.wav"), left, right);
}

// 2. Bright pleasant Sofia reply ping (marimba-like double harmonic)
function generateSofiaPop() {
  const { left, right } = createBuffer(0.32);
  for (let i = 0; i < left.length; i++) {
    const t = i / SAMPLE_RATE;
    const env = Math.exp(-t * 16) * Math.min(1, t / 0.005);
    const f1 = 783.99; // G5
    const f2 = 1174.66; // D6
    const s =
      (Math.sin(2 * Math.PI * f1 * t) * 0.6 +
        Math.sin(2 * Math.PI * f2 * t) * 0.25) *
      0.42 *
      env;
    left[i] = s * 0.95;
    right[i] = s;
  }
  writeStereoWav(path.join(OUT_DIR, "pop-sofia.wav"), left, right);
}

// 3. Uplifting confirmation arpeggio chime (Summary card)
function generateSuccessChime() {
  const { left, right } = createBuffer(1.1);
  const notes = [
    { freq: 523.25, start: 0.0 }, // C5
    { freq: 659.25, start: 0.075 }, // E5
    { freq: 783.99, start: 0.15 }, // G5
    { freq: 1046.5, start: 0.225 }, // C6
  ];

  for (const n of notes) {
    const startIdx = Math.floor(n.start * SAMPLE_RATE);
    for (let i = startIdx; i < left.length; i++) {
      const t = (i - startIdx) / SAMPLE_RATE;
      const env = Math.exp(-t * 5.2) * Math.min(1, t / 0.008);
      const tone =
        (Math.sin(2 * Math.PI * n.freq * t) * 0.7 +
          Math.sin(2 * Math.PI * n.freq * 2 * t) * 0.15) *
        0.24 *
        env;
      left[i] += tone * 0.95;
      right[i] += tone * 1.05;
    }
  }
  writeStereoWav(path.join(OUT_DIR, "success-chime.wav"), left, right);
}

// 4. Gentle airy whoosh for CTA transition
function generateWhoosh() {
  const { left, right } = createBuffer(0.55);
  let lpL = 0;
  let lpR = 0;
  for (let i = 0; i < left.length; i++) {
    const t = i / SAMPLE_RATE;
    const norm = t / 0.55;
    const env = Math.sin(Math.PI * norm) ** 1.6;
    const noiseL = Math.random() * 2 - 1;
    const noiseR = Math.random() * 2 - 1;
    const alpha = 0.04 + 0.14 * Math.sin(Math.PI * norm);
    lpL += alpha * (noiseL - lpL);
    lpR += alpha * (noiseR - lpR);
    left[i] = lpL * env * 0.45;
    right[i] = lpR * env * 0.45;
  }
  writeStereoWav(path.join(OUT_DIR, "whoosh-cta.wav"), left, right);
}

// 5. Vibrant, upbeat 18s beauty-pop / chic house groove (118 BPM)
function generateBgMusic() {
  const duration = 18.0;
  const { left, right } = createBuffer(duration);

  // Uplifting pop-house progression: Fmaj7 -> G6 -> Em7 -> Am7
  const chords = [
    [349.23, 440.0, 523.25, 659.25], // Fmaj7
    [392.0, 493.88, 587.33, 659.25], // G6
    [329.63, 392.0, 493.88, 587.33], // Em7
    [220.0, 329.63, 392.0, 523.25], // Am7
  ];

  // Bright catchy pluck melody notes (16th-note groove pattern)
  const arpOrder = [0, 2, 1, 3, 2, 3, 1, 2];

  const bpm = 118;
  const beatSec = 60 / bpm; // ~0.508s
  const sixteenthSec = beatSec / 4;
  const barSec = beatSec * 4;

  // Deterministic pseudo-noise for crisp hi-hats & claps
  let rng = 1337;
  const nextNoise = () => {
    rng = (rng * 16807) % 2147483647;
    return (rng / 2147483647) * 2 - 1;
  };

  for (let i = 0; i < left.length; i++) {
    const t = i / SAMPLE_RATE;
    const chordIdx = Math.floor(t / (barSec / 2)) % chords.length;
    const chord = chords[chordIdx];

    const beatPosSec = t % beatSec;
    const barPosSec = t % barSec;
    const stepIdx = Math.floor(t / sixteenthSec);
    const stepLocalSec = t % sixteenthSec;

    // 1. Sidechain pump envelope from 4-on-the-floor kick
    const sidechain = Math.min(1, 0.25 + (beatPosSec / beatSec) * 0.95);

    // 2. Punchy house kick on every beat
    const kickEnv = beatPosSec < 0.16 ? Math.exp(-beatPosSec * 28) : 0;
    const kickFreq = 48 + 115 * Math.exp(-beatPosSec * 50);
    const kick = Math.sin(2 * Math.PI * kickFreq * beatPosSec) * 0.36 * kickEnv;

    // 3. Crisp clap/snare on beats 2 and 4
    const twoFourPos = (t + beatSec) % (beatSec * 2);
    const clapEnv = twoFourPos < 0.12 ? Math.exp(-twoFourPos * 34) : 0;
    const clapNoise = nextNoise();
    const clap = clapNoise * 0.16 * clapEnv;

    // 4. Off-beat crisp open hi-hat (every "&" of the beat)
    const offBeatPos = (t + beatSec / 2) % beatSec;
    const hatEnv = offBeatPos < 0.08 ? Math.exp(-offBeatPos * 55) : 0;
    const hat = nextNoise() * 0.09 * hatEnv;

    // 5. Groovy syncopated bassline (root + octave bounce)
    const bassFreq =
      stepIdx % 4 === 2 ? chord[0] / 2 : chord[0] / 4; // octave jump on off-beat
    const bassEnv = Math.exp(-stepLocalSec * 14) * (stepIdx % 2 === 0 ? 1 : 0.75);
    const bass =
      (Math.sin(2 * Math.PI * bassFreq * t) * 0.8 +
        Math.sin(2 * Math.PI * bassFreq * 2 * t) * 0.2) *
      0.24 *
      bassEnv *
      sidechain;

    // 6. Bright rhythmic synth pluck arpeggio
    const arpNoteFreq = chord[arpOrder[stepIdx % arpOrder.length]];
    const pluckEnv = Math.exp(-stepLocalSec * 18) * Math.min(1, stepLocalSec / 0.004);
    const pluckPlay = stepIdx % 16 !== 15 ? 1 : 0.4;
    const pluckL =
      (Math.sin(2 * Math.PI * arpNoteFreq * t) * 0.65 +
        Math.sin(2 * Math.PI * arpNoteFreq * 2 * t) * 0.25 +
        Math.sin(2 * Math.PI * arpNoteFreq * 3 * t) * 0.1) *
      0.16 *
      pluckEnv *
      pluckPlay;
    const pluckR =
      (Math.sin(2 * Math.PI * (arpNoteFreq * 1.003) * t) * 0.65 +
        Math.sin(2 * Math.PI * (arpNoteFreq * 2.003) * t) * 0.25 +
        Math.sin(2 * Math.PI * arpNoteFreq * 3 * t) * 0.1) *
      0.16 *
      pluckEnv *
      pluckPlay;

    // 7. Warm stereo supersaw/pad shimmer
    let padL = 0;
    let padR = 0;
    for (let c = 0; c < chord.length; c++) {
      const f = chord[c] / 2;
      padL += Math.sin(2 * Math.PI * (f - 0.6) * t) * 0.045;
      padR += Math.sin(2 * Math.PI * (f + 0.6) * t) * 0.045;
    }

    // Master fade in (0.35s) and fade out (0.9s)
    const masterEnv =
      Math.min(1, t / 0.35) * Math.min(1, (duration - t) / 0.9);

    left[i] =
      (kick + clap + hat + bass + pluckL + padL * sidechain) * masterEnv * 0.82;
    right[i] =
      (kick + clap + hat + bass + pluckR + padR * sidechain) * masterEnv * 0.82;
  }

  writeStereoWav(path.join(OUT_DIR, "bg-beauty-lofi.wav"), left, right);
}

generateClientPop();
generateSofiaPop();
generateSuccessChime();
generateWhoosh();
generateBgMusic();

console.log("✅ Áudios gerados em public/audio/reels/");
