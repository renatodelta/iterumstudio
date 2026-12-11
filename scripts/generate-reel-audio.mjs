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

// 5. High-energy, explosive, driving 18s electro-pop / dance beat (128 BPM)
//    - 0.0s–2.4s: Driving tension buildup + snare roll + riser
//    - 2.4s: EXPLOSIVE DROP synced with phone entrance!
function generateBgMusic() {
  const duration = 18.0;
  const { left, right } = createBuffer(duration);

  const bpm = 128;
  const beatSec = 60 / bpm; // ~0.46875s
  const sixteenthSec = beatSec / 4;
  const barSec = beatSec * 4;
  const dropTime = 2.4;

  // Energetic anthemic progression: F#m -> D -> A -> E (bright, driving, uplifting)
  // Root freqs (bass) & bright chord tones
  const progression = [
    { bass: 92.5, lead: [369.99, 440.0, 554.37, 739.99] }, // F#m
    { bass: 73.42, lead: [293.66, 369.99, 440.0, 587.33] }, // D
    { bass: 110.0, lead: [329.63, 440.0, 554.37, 659.25] }, // A
    { bass: 82.41, lead: [329.63, 415.3, 493.88, 659.25] }, // E
  ];

  // Driving 16th-note lead melody pattern
  const leadPattern = [0, 2, 1, 3, 2, 3, 1, 2, 0, 1, 3, 2, 3, 2, 3, 1];

  // Deterministic noise for crisp snares, risers, crashes & hi-hats
  let rng = 4242;
  const nextNoise = () => {
    rng = (rng * 16807) % 2147483647;
    return (rng / 2147483647) * 2 - 1;
  };

  // Helper: band-limited bright sawtooth-like wave (rich harmonics without harsh aliasing)
  const brightWave = (phase) => {
    return (
      Math.sin(phase) * 0.55 +
      Math.sin(phase * 2) * 0.25 +
      Math.sin(phase * 3) * 0.13 +
      Math.sin(phase * 4) * 0.07
    );
  };

  for (let i = 0; i < left.length; i++) {
    const t = i / SAMPLE_RATE;
    const isDrop = t >= dropTime;
    const tDrop = Math.max(0, t - dropTime);

    const chordIdx = isDrop
      ? Math.floor(tDrop / (barSec / 2)) % progression.length
      : 0;
    const current = progression[chordIdx];

    const beatPosSec = t % beatSec;
    const stepIdx = Math.floor(t / sixteenthSec);
    const stepLocalSec = t % sixteenthSec;

    let sumL = 0;
    let sumR = 0;

    if (!isDrop) {
      // === BUILDUP (0.0s -> 2.4s): Riser + accelerating snare roll + filtered riff ===
      const progress = t / dropTime; // 0 -> 1

      // Rising pitch sweep
      const riserFreq = 180 * Math.pow(6, progress);
      const riser = Math.sin(2 * Math.PI * riserFreq * t) * 0.18 * progress;

      // Accelerating snare roll (8ths -> 16ths -> 32nds)
      const rollRate = progress < 0.5 ? beatSec / 2 : progress < 0.8 ? sixteenthSec : sixteenthSec / 2;
      const rollLocal = t % rollRate;
      const snareRollEnv = Math.exp(-rollLocal * 38);
      const snareRoll = nextNoise() * (0.1 + 0.28 * progress) * snareRollEnv;

      // Filtered driving pulse
      const pulseEnv = Math.exp(-stepLocalSec * 14);
      const pulse =
        brightWave(2 * Math.PI * current.lead[0] * t) *
        (0.12 + 0.18 * progress) *
        pulseEnv;

      sumL = riser + snareRoll + pulse;
      sumR = riser + snareRoll + pulse;
    } else {
      // === EXPLOSIVE DROP (2.4s -> 18.0s) ===
      const sidechain = Math.min(1, 0.16 + (beatPosSec / beatSec) * 1.05);

      // 1. Impact boom + crash at exact drop (2.4s) & summary climax (11.0s)
      let impact = 0;
      if (tDrop < 1.3) {
        const crashEnv = Math.exp(-tDrop * 3.2);
        const subBoom =
          Math.sin(2 * Math.PI * (45 + 90 * Math.exp(-tDrop * 12)) * tDrop) *
          Math.exp(-tDrop * 5) *
          0.45;
        impact = nextNoise() * 0.28 * crashEnv + subBoom;
      }
      if (t >= 11.0 && t < 12.2) {
        const tCli = t - 11.0;
        impact += nextNoise() * 0.2 * Math.exp(-tCli * 3.5);
      }

      // 2. Heavy, punchy 128 BPM 4-on-the-floor kick
      const kickEnv = beatPosSec < 0.18 ? Math.exp(-beatPosSec * 24) : 0;
      const kickFreq = 46 + 155 * Math.exp(-beatPosSec * 58);
      const kickClick =
        beatPosSec < 0.015 ? Math.sin(2 * Math.PI * 1600 * beatPosSec) * 0.18 : 0;
      const kick =
        (Math.sin(2 * Math.PI * kickFreq * beatPosSec) * 0.44 + kickClick) *
        kickEnv;

      // 3. Explosive layered clap + snare on beats 2 & 4
      const twoFourPos = (tDrop + beatSec) % (beatSec * 2);
      const clapEnv = twoFourPos < 0.15 ? Math.exp(-twoFourPos * 26) : 0;
      const snareBody =
        Math.sin(2 * Math.PI * 195 * twoFourPos) * Math.exp(-twoFourPos * 35) * 0.2;
      const clap = nextNoise() * 0.24 * clapEnv + snareBody;

      // 4. Driving 16th-note hi-hats (accented on off-beats)
      const isOffBeat = stepIdx % 4 === 2;
      const hatEnv = Math.exp(-stepLocalSec * (isOffBeat ? 28 : 65));
      const hat = nextNoise() * (isOffBeat ? 0.13 : 0.06) * hatEnv;

      // 5. Driving 16th-note octave-jumping bassline
      const octaveUp = stepIdx % 2 === 1 ? 2 : 1;
      const bassFreq = current.bass * octaveUp;
      const bassEnv = Math.exp(-stepLocalSec * 12);
      const bass =
        (Math.sin(2 * Math.PI * bassFreq * t) * 0.7 +
          brightWave(2 * Math.PI * bassFreq * t) * 0.3) *
        0.28 *
        bassEnv *
        sidechain;

      // 6. Super-bright stereo supersaw lead melody
      const noteFreq = current.lead[leadPattern[stepIdx % leadPattern.length]];
      const leadEnv =
        Math.exp(-stepLocalSec * 11) * Math.min(1, stepLocalSec / 0.003);
      const leadL =
        (brightWave(2 * Math.PI * (noteFreq * 0.996) * t) +
          brightWave(2 * Math.PI * (noteFreq * 1.004) * t)) *
        0.13 *
        leadEnv;
      const leadR =
        (brightWave(2 * Math.PI * (noteFreq * 0.994) * t) +
          brightWave(2 * Math.PI * (noteFreq * 1.006) * t)) *
        0.13 *
        leadEnv;

      // 7. Pumping wide supersaw power chords
      let chordL = 0;
      let chordR = 0;
      for (let c = 0; c < current.lead.length; c++) {
        const f = current.lead[c] / 2;
        chordL += brightWave(2 * Math.PI * (f * 0.995) * t) * 0.048;
        chordR += brightWave(2 * Math.PI * (f * 1.005) * t) * 0.048;
      }

      sumL = impact + kick + clap + hat + bass + leadL + chordL * sidechain;
      sumR = impact + kick + clap + hat + bass + leadR + chordR * sidechain;
    }

    // Master soft limiter (tanh) + clean fade in/out
    const masterEnv =
      Math.min(1, t / 0.15) * Math.min(1, (duration - t) / 0.75);
    left[i] = Math.tanh(sumL * 1.15) * masterEnv * 0.88;
    right[i] = Math.tanh(sumR * 1.15) * masterEnv * 0.88;
  }

  writeStereoWav(path.join(OUT_DIR, "bg-beauty-lofi.wav"), left, right);
}

generateClientPop();
generateSofiaPop();
generateSuccessChime();
generateWhoosh();
generateBgMusic();

console.log("✅ Áudios gerados em public/audio/reels/");
