// Every sound, made from oscillators and noise and sent to the kit's output:
// a bed of water and a low chord, the tick of the clock, and each move.
import type { Kit } from '../platform/kit/types';

export interface Sound {
  /** Keeps the clock ticking. */
  update(dt: number): void;
  pick(): void;
  /** `to` is the height the filling chamber reaches: higher water, higher note. */
  pour(to: number, bore: number): void;
  blocked(): void;
  gate(): void;
  /** The leak let a mark through. */
  drip(): void;
  /** The boat's bell, rung for advice or to change boats. The second boat's is lower. */
  bell(boat: number): void;
  sail(): void;
  undo(): void;
  restart(): void;
  /** Bells, one for each lock opened. */
  chime(count: number): void;
}

// A pentatonic scale, so any run of heights sounds like a tune.
const SCALE = [0, 2, 4, 7, 9, 12, 14, 16, 19];
const note = (step: number): number => 220 * Math.pow(2, SCALE[Math.min(SCALE.length - 1, Math.max(0, step))] / 12);

export function createSound(kit: Kit): Sound {
  const { ctx, out } = kit.audio;

  const seconds = 2.4;
  const impulse = ctx.createBuffer(2, Math.floor(ctx.sampleRate * seconds), ctx.sampleRate);
  for (let channel = 0; channel < 2; channel += 1) {
    const data = impulse.getChannelData(channel);
    for (let i = 0; i < data.length; i += 1) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / data.length, 3);
  }
  const hall = ctx.createConvolver();
  hall.buffer = impulse;
  const wet = ctx.createGain();
  wet.gain.value = 0.3;
  hall.connect(wet).connect(out);
  const bus = ctx.createGain();
  bus.gain.value = 0.9;
  bus.connect(out);
  bus.connect(hall);

  const hiss = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
  const samples = hiss.getChannelData(0);
  for (let i = 0; i < samples.length; i += 1) samples[i] = Math.random() * 2 - 1;

  // The bed: water moving somewhere below, and a chord that breathes.
  const stream = ctx.createBufferSource();
  stream.buffer = hiss;
  stream.loop = true;
  const streamTone = ctx.createBiquadFilter();
  streamTone.type = 'lowpass';
  streamTone.frequency.value = 380;
  const streamGain = ctx.createGain();
  streamGain.gain.value = 0.075;
  stream.connect(streamTone).connect(streamGain).connect(bus);
  stream.start();
  const chord = ctx.createGain();
  chord.gain.value = 0.03;
  chord.connect(bus);
  [110, 164.81, 220, 277.18].forEach((frequency, i) => {
    const osc = ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.value = frequency;
    osc.detune.value = i * 3 - 4;
    const breath = ctx.createGain();
    breath.gain.value = 0.5;
    const swell = ctx.createOscillator();
    swell.frequency.value = 0.05 + i * 0.017;
    const depth = ctx.createGain();
    depth.gain.value = 0.4;
    swell.connect(depth).connect(breath.gain);
    osc.connect(breath).connect(chord);
    osc.start();
    swell.start();
  });

  const tone = (type: OscillatorType, from: number, to: number, start: number, length: number, level: number): void => {
    const at = ctx.currentTime + start;
    const osc = ctx.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(from, at);
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, to), at + length);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, at);
    gain.gain.exponentialRampToValueAtTime(level, at + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + length);
    osc.connect(gain).connect(bus);
    osc.start(at);
    osc.stop(at + length + 0.05);
  };
  const wash = (from: number, to: number, start: number, length: number, level: number, q: number): void => {
    const at = ctx.currentTime + start;
    const source = ctx.createBufferSource();
    source.buffer = hiss;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.value = q;
    filter.frequency.setValueAtTime(from, at);
    filter.frequency.exponentialRampToValueAtTime(to, at + length);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, at);
    gain.gain.exponentialRampToValueAtTime(level, at + Math.min(0.05, length * 0.3));
    gain.gain.exponentialRampToValueAtTime(0.0001, at + length);
    source.connect(filter).connect(gain).connect(bus);
    source.start(at, Math.random());
    source.stop(at + length + 0.05);
  };
  const bell = (frequency: number, start: number, level: number): void => {
    [1, 2.01, 2.76, 5.4].forEach((ratio, i) => tone('sine', frequency * ratio, frequency * ratio * 0.999, start, 2.4 / (i + 1), level / (i + 1)));
  };

  let beat = 0;
  let tock = false;
  return {
    update(dt) {
      beat += dt;
      if (beat < 1) return;
      beat %= 1;
      tock = !tock;
      wash(tock ? 2300 : 3000, tock ? 1700 : 2400, 0, 0.05, 0.09, 5);
    },
    pick() { tone('triangle', 900, 700, 0, 0.05, 0.07); },
    pour(to, bore) {
      for (let i = 0; i < 3; i += 1) wash(1500 - i * 200, 900, i * 0.06, 0.05, 0.16, 3); // the ratchet
      wash(320, 950, 0.05, 0.6 + bore * 0.15, 0.3, 1.3);
      tone('sine', note(to) * 0.99, note(to), 0.12, 0.7, 0.13);
      tone('triangle', note(to) * 2, note(to) * 2, 0.12, 0.3, 0.03);
    },
    blocked() {
      tone('square', 120, 70, 0, 0.12, 0.07);
      wash(500, 200, 0, 0.12, 0.2, 1);
    },
    gate() {
      wash(260, 700, 0, 0.35, 0.14, 2);
      tone('sine', 659.26, 659.26, 0.05, 0.5, 0.08);
      tone('sine', 880, 880, 0.16, 0.7, 0.08);
    },
    drip() {
      [0, 0.13, 0.24].forEach((start, i) => tone('sine', 1250 - i * 190, 2100 - i * 260, 0.18 + start, 0.09, 0.12));
      wash(900, 500, 0.2, 0.4, 0.13, 2);
    },
    bell(boat) {
      const pitch = boat > 0 ? 659.26 : 987.77;
      bell(pitch, 0, 0.1);
      bell(pitch, 0.2, 0.08);
    },
    sail() {
      wash(500, 1300, 0, 0.9, 0.2, 0.8);
      tone('sine', 196, 294, 0, 0.35, 0.12);
    },
    undo() {
      wash(1000, 350, 0, 0.35, 0.2, 1.3);
      tone('sine', 440, 294, 0, 0.22, 0.09);
    },
    restart() {
      wash(1300, 220, 0, 0.8, 0.28, 1.1);
      tone('sine', 440, 147, 0, 0.55, 0.1);
    },
    chime(count) {
      [523.25, 659.26, 783.99].forEach((frequency, i) => tone('triangle', frequency, frequency, i * 0.11, 0.9, 0.09));
      for (let i = 0; i < count; i += 1) bell(261.63, 0.45 + i * 0.55, 0.17);
    },
  };
}
