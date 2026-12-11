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

// 5. Warm, modern 18s beauty/lofi ambient chord progression (90 BPM)
function generateBgMusic() {
  const duration = 18.0;
  const { left, right } = createBuffer(duration);

  // 4-bar chord progression (Fmaj7 -> Em7 -> Dm7 -> Cmaj7), 2s per chord, repeated
  const chords = [
    [174.61, 220.0, 261.63, 329.63], // Fmaj7
    [164.81, 196.0, 246.94, 293.66], // Em7
    [146.83, 174.61, 220.0, 261.63], // Dm7
    [130.81, 164.81, 196.0, 246.94], // Cmaj7
  ];

  const beatSec = 60 / 90; // 0.6667s per beat

  for (let i = 0; i < left.length; i++) {
    const t = i / SAMPLE_RATE;
    const chordDuration = 2.25;
    const chordIdx = Math.floor(t / chordDuration) % chords.length;
    const localT = t % chordDuration;
    const chord = chords[chordIdx];

    // Smooth Rhodes-like pad envelope per chord
    const padEnv =
      Math.min(1, localT / 0.08) *
      Math.min(1, (chordDuration - localT) / 0.15) *
      (0.65 + 0.35 * Math.exp(-localT * 1.4));

    let padL = 0;
    let padR = 0;
    for (let c = 0; c < chord.length; c++) {
      const f = chord[c];
      // Slight stereo detune for warmth
      const sL =
        Math.sin(2 * Math.PI * (f - 0.35) * t) +
        0.18 * Math.sin(2 * Math.PI * f * 2 * t);
      const sR =
        Math.sin(2 * Math.PI * (f + 0.35) * t) +
        0.18 * Math.sin(2 * Math.PI * f * 2 * t);
      padL += sL * 0.08;
      padR += sR * 0.08;
    }

    // Warm sub bass on root note
    const rootFreq = chord[0] / 2;
    const beatPos = (t % beatSec) / beatSec;
    const bassPulse = Math.exp(-beatPos * 2.5);
    const bass = Math.sin(2 * Math.PI * rootFreq * t) * 0.14 * bassPulse;

    // Gentle soft pulse kick on beats 1 and 3
    const barPos = t % (beatSec * 2);
    const kickEnv = barPos < 0.14 ? Math.exp(-barPos * 35) : 0;
    const kickFreq = 55 + 75 * Math.exp(-barPos * 45);
    const kick = Math.sin(2 * Math.PI * kickFreq * barPos) * 0.22 * kickEnv;

    // Global fade in (0.6s) and fade out (1.2s)
    const masterEnv =
      Math.min(1, t / 0.6) * Math.min(1, (duration - t) / 1.2);

    left[i] = (padL * padEnv + bass + kick) * masterEnv * 0.7;
    right[i] = (padR * padEnv + bass + kick) * masterEnv * 0.7;
  }

  writeStereoWav(path.join(OUT_DIR, "bg-beauty-lofi.wav"), left, right);
}

generateClientPop();
generateSofiaPop();
generateSuccessChime();
generateWhoosh();
generateBgMusic();

console.log("✅ Áudios gerados em public/audio/reels/");
