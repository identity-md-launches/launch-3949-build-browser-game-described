// Every sound, made from oscillators and noise and sent to the kit's output.
// The bed is water below, a chord that changes, and a music box that keeps time
// with the clock. Over it: the rush of water while it moves, the engine while a
// boat is under way, and one sound for each move.
import type { Kit } from '../platform/kit/types';

export interface Sound {
  /** Keeps the clock and the music going. `flow` is how fast water moves, `way` how fast a boat does, both 0 to 1. */
  update(dt: number, flow: number, way: number): void;
  /** The music thickens a little with each lock opened. */
  setHour(hour: number): void;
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
  /** The last lock: a run up the scale over the bells. */
  finale(): void;
}

// A pentatonic scale, so any run of heights sounds like a tune.
const SCALE = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24];
const note = (step: number): number => 220 * Math.pow(2, SCALE[Math.min(SCALE.length - 1, Math.max(0, step))] / 12);

// Four bars of four seconds: A, F sharp minor, D, E. Half steps from A.
const CHORDS = [[0, 7, 12, 16], [-3, 4, 9, 16], [-7, 5, 9, 14], [-5, 2, 7, 14]];
/** What the music box plays over the four bars, eight places to a bar. Steps of the scale; -1 is a rest. */
const TUNES = [
  [5, -1, 7, -1, 8, -1, -1, 7, 4, -1, 7, -1, 5, -1, -1, -1, 6, -1, 4, -1, 9, -1, 8, -1, 6, -1, -1, 3, 6, -1, -1, -1],
  [-1, -1, 8, 7, 5, -1, -1, -1, -1, -1, 9, 8, 7, -1, -1, -1, -1, 4, 6, -1, 9, -1, -1, 8, 6, -1, -1, -1, 3, -1, 6, -1],
  [10, -1, 8, -1, 7, -1, 5, -1, 9, -1, 7, -1, 4, -1, -1, -1, -1, -1, 9, -1, 6, -1, 4, -1, 3, -1, 6, -1, 8, -1, -1, -1],
  [-1, -1, -1, -1, 5, -1, -1, -1, 4, -1, -1, -1, -1, -1, 7, -1, 6, -1, -1, -1, -1, -1, 4, -1, 3, -1, -1, -1, -1, -1, -1, -1],
];
const PLACES = 32;
const PLACE = 0.5; // seconds

export function createSound(kit: Kit): Sound {
  const { ctx, out } = kit.audio;

  const seconds = 2.6;
  const impulse = ctx.createBuffer(2, Math.floor(ctx.sampleRate * seconds), ctx.sampleRate);
  for (let channel = 0; channel < 2; channel += 1) {
    const data = impulse.getChannelData(channel);
    let low = 0;
    for (let i = 0; i < data.length; i += 1) {
      const left = 1 - i / data.length;
      low += (Math.random() * 2 - 1 - low) * (0.2 + left * 0.7); // the far end of the hall is duller
      data[i] = low * Math.pow(left, 3);
    }
  }
  const hall = ctx.createConvolver();
  hall.buffer = impulse;
  const wet = ctx.createGain();
  wet.gain.value = 0.34;
  // A soft limit, so bells over a splash over a chord never crackle.
  const limit = ctx.createDynamicsCompressor();
  limit.threshold.value = -12;
  limit.ratio.value = 5;
  limit.attack.value = 0.004;
  limit.release.value = 0.2;
  limit.connect(out);
  hall.connect(wet).connect(limit);
  const bus = ctx.createGain();
  bus.gain.value = 0.9;
  bus.connect(limit);
  bus.connect(hall);

  const hiss = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
  const samples = hiss.getChannelData(0);
  for (let i = 0; i < samples.length; i += 1) samples[i] = Math.random() * 2 - 1;

  /** Noise that never stops, through a filter, at a level. */
  const loop = (type: BiquadFilterType, frequency: number, q: number, level: number, rate: number): { filter: BiquadFilterNode; gain: GainNode } => {
    const source = ctx.createBufferSource();
    source.buffer = hiss;
    source.loop = true;
    source.playbackRate.value = rate;
    const filter = ctx.createBiquadFilter();
    filter.type = type;
    filter.frequency.value = frequency;
    filter.Q.value = q;
    const gain = ctx.createGain();
    gain.gain.value = level;
    source.connect(filter).connect(gain).connect(bus);
    source.start();
    return { filter, gain };
  };
  const drift = (target: AudioParam, rate: number, amount: number): void => {
    const osc = ctx.createOscillator();
    osc.frequency.value = rate;
    const depth = ctx.createGain();
    depth.gain.value = amount;
    osc.connect(depth).connect(target);
    osc.start();
  };

  // The bed: water moving somewhere below, some of it nearer, and a chord that breathes.
  const stream = loop('lowpass', 360, 0.4, 0.075, 1);
  drift(stream.filter.frequency, 0.07, 110);
  const lap = loop('bandpass', 900, 2.2, 0.012, 0.8);
  drift(lap.gain.gain, 0.19, 0.009);
  const rush = loop('bandpass', 520, 0.9, 0, 1.1);
  const air = ctx.createBiquadFilter();
  air.type = 'lowpass';
  air.frequency.value = 700;
  const chord = ctx.createGain();
  chord.gain.value = 0.034;
  air.connect(chord).connect(bus);
  const voices = CHORDS[0].map((step, i) => {
    const pair = [-1, 1].map((side) => {
      const osc = ctx.createOscillator();
      osc.type = i === 0 ? 'triangle' : 'sawtooth';
      osc.frequency.value = 110 * Math.pow(2, step / 12);
      osc.detune.value = side * (4 + i);
      return osc;
    });
    const breath = ctx.createGain();
    breath.gain.value = i === 0 ? 0.6 : 0.28;
    drift(breath.gain, 0.05 + i * 0.017, 0.14);
    for (const osc of pair) { osc.connect(breath); osc.start(); }
    breath.connect(air);
    return pair;
  });

  // The boat's little engine: a low note that beats, silent until a boat is under way.
  const engine = ctx.createOscillator();
  engine.type = 'triangle';
  engine.frequency.value = 74;
  const putter = ctx.createGain();
  putter.gain.value = 0.5;
  const strokes = ctx.createOscillator();
  strokes.type = 'square';
  strokes.frequency.value = 8;
  const stroke = ctx.createGain();
  stroke.gain.value = 0.5;
  strokes.connect(stroke).connect(putter.gain);
  const throttle = ctx.createGain();
  throttle.gain.value = 0;
  engine.connect(putter).connect(throttle).connect(bus);
  engine.start();
  strokes.start();

  const tone = (type: OscillatorType, from: number, to: number, start: number, length: number, level: number, attack = 0.008): void => {
    const at = ctx.currentTime + start;
    const osc = ctx.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(from, at);
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, to), at + length);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, at);
    gain.gain.exponentialRampToValueAtTime(level, at + attack);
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
  /** One pin of the music box. */
  const pin = (step: number, start: number, level: number): void => {
    const pitch = note(step);
    tone('sine', pitch, pitch, start, 1.5, level, 0.004);
    tone('sine', pitch * 3.01, pitch * 3, start, 0.35, level * 0.3, 0.003);
    tone('triangle', pitch * 2, pitch * 2, start, 0.12, level * 0.18, 0.003);
  };

  let clock = 0;
  let place = -1;
  let round = 0;
  let hour = 0;
  /** One place of the music: the tick, a new chord at each bar, and whatever the tune has here. */
  const step = (): void => {
    place += 1;
    if (place >= PLACES) { place = 0; round += 1; }
    if (place % 2 === 0) {
      const tock = place % 4 === 2;
      wash(tock ? 2300 : 3000, tock ? 1700 : 2400, 0, 0.05, 0.08, 5);
    }
    const bar = Math.floor(place / 8);
    if (place % 8 === 0) {
      voices.forEach((pair, i) => {
        for (const osc of pair) osc.frequency.setTargetAtTime(110 * Math.pow(2, CHORDS[bar][i] / 12), ctx.currentTime, 0.35);
      });
      air.frequency.setTargetAtTime(560 + hour * 45, ctx.currentTime, 1.5);
      const root = 55 * Math.pow(2, CHORDS[bar][0] / 12);
      tone('sine', root * 2, root * 2, 0, 3, 0.07, 0.06);
    }
    // One round in four the box rests, so the tower is heard.
    const tune = TUNES[(round + Math.floor(round / 4)) % TUNES.length];
    const pick = tune[place];
    if (round % 4 !== 3 && pick >= 0) pin(pick, 0, 0.042);
    // From the third lock on, a second part answers under the tune.
    if (hour >= 2 && place % 4 === 2) {
      const under = 220 * Math.pow(2, CHORDS[bar][1 + (Math.floor(place / 4) % 3)] / 12);
      tone('sine', under, under, 0, 0.9, 0.018 + Math.min(6, hour) * 0.0022, 0.006);
    }
  };

  return {
    update(dt, flow, way) {
      clock += dt;
      if (clock >= PLACE) { clock %= PLACE; step(); }
      const now = ctx.currentTime;
      rush.gain.gain.setTargetAtTime(flow * 0.2, now, 0.06);
      rush.filter.frequency.setTargetAtTime(380 + flow * 700, now, 0.1);
      throttle.gain.setTargetAtTime(way * 0.09, now, 0.1);
      strokes.frequency.setTargetAtTime(6 + way * 6, now, 0.1);
    },
    setHour(next) { hour = next; },
    pick() {
      tone('triangle', 900, 700, 0, 0.05, 0.07);
      wash(2600, 1900, 0, 0.03, 0.05, 4);
    },
    pour(to, bore) {
      for (let i = 0; i < 4; i += 1) wash(1500 - i * 160, 900, i * 0.055, 0.045, 0.16, 3); // the ratchet
      tone('sawtooth', 92, 128, 0, 0.16, 0.025); // the wheel's squeak
      wash(320, 950, 0.05, 0.6 + bore * 0.15, 0.2, 1.3);
      tone('sine', note(to) * 0.99, note(to), 0.12, 0.7, 0.13);
      tone('triangle', note(to) * 2, note(to) * 2, 0.12, 0.3, 0.03);
      if (bore > 1) tone('sine', note(Math.max(0, to - 2)), note(Math.max(0, to - 2)), 0.05, 0.5, 0.08);
    },
    blocked() {
      tone('square', 120, 70, 0, 0.12, 0.06);
      tone('triangle', 240, 180, 0.02, 0.1, 0.06);
      wash(500, 200, 0, 0.12, 0.2, 1);
    },
    gate() {
      wash(260, 700, 0, 0.35, 0.14, 2);
      wash(1900, 1500, 0.02, 0.05, 0.12, 4); // the latch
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
      wash(500, 1300, 0, 0.9, 0.18, 0.8);
      // Two pipes of a small whistle.
      tone('triangle', 554.37, 560, 0, 0.32, 0.05, 0.04);
      tone('triangle', 659.26, 665, 0, 0.32, 0.05, 0.04);
      wash(3200, 2800, 0, 0.3, 0.03, 1);
    },
    undo() {
      for (let i = 0; i < 3; i += 1) wash(900 + i * 200, 1300, i * 0.05, 0.04, 0.1, 3); // the ratchet, backwards
      wash(1000, 350, 0, 0.35, 0.18, 1.3);
      tone('sine', 440, 294, 0, 0.22, 0.09);
    },
    restart() {
      wash(1300, 220, 0, 0.8, 0.28, 1.1);
      tone('sine', 440, 147, 0, 0.55, 0.1);
    },
    chime(count) {
      [5, 7, 8].forEach((height, i) => tone('triangle', note(height), note(height), i * 0.11, 0.9, 0.09));
      for (let i = 0; i < count; i += 1) bell(220, 0.45 + i * 0.55, 0.17);
    },
    finale() {
      for (let i = 0; i < SCALE.length; i += 1) pin(i, 0.5 + i * 0.16, 0.08);
      [0, 4, 7, 12].forEach((half) => tone('triangle', 220 * Math.pow(2, half / 12), 220 * Math.pow(2, half / 12), 2.4, 3.6, 0.05, 0.3));
    },
  };
}
