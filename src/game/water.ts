// The water. Three lit materials for each stretch of it: the body, the skin on
// top and the bright brim along the glass. A little shader in each makes waves
// run along the surface, darkens the depths and throws moving light about.
import * as THREE from 'three';

interface Dial { value: number }

export interface WaterRig {
  readonly body: THREE.MeshStandardMaterial;
  readonly skin: THREE.MeshStandardMaterial;
  readonly brim: THREE.MeshStandardMaterial;
  /** How rough the surface is, 0 at rest to 1. */
  readonly rock: Dial;
  /** How far the surface tips, in height for each unit across. */
  readonly lean: Dial;
}

const WAVES = `
uniform float uTime;
uniform float uRock;
uniform float uLean;
uniform float uSeed;
varying vec2 vPool;
varying float vUnder;
float lift(float x) {
  float s = x + uSeed;
  return (0.011 + 0.045 * uRock) * (sin(s * 4.1 + uTime * 2.1) * 0.6 + sin(s * 7.7 - uTime * 2.9) * 0.4) + x * uLean;
}
`;

const DEPTHS = `
uniform float uTime;
varying vec2 vPool;
varying float vUnder;
float weave(vec2 at) {
  vec2 p = mod(at * 6.2832, 6.2832) - 250.0;
  vec2 i = p;
  float c = 1.0;
  for (int n = 0; n < 3; n++) {
    float t = uTime * 0.55 * (1.0 - 3.5 / float(n + 1));
    i = p + vec2(cos(t - i.x) + sin(t + i.y), sin(t - i.y) + cos(t + i.x));
    c += 1.0 / length(vec2(p.x / (sin(i.x + t) / 0.005), p.y / (cos(i.y + t) / 0.005)));
  }
  c = 1.17 - pow(c / 3.0, 1.4);
  return clamp(pow(abs(c), 8.0), 0.0, 1.4);
}
`;

function waving(material: THREE.MeshStandardMaterial, dials: { time: Dial; rock: Dial; lean: Dial; seed: Dial }, solid: boolean, caustics: boolean): THREE.MeshStandardMaterial {
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = dials.time;
    shader.uniforms.uRock = dials.rock;
    shader.uniforms.uLean = dials.lean;
    shader.uniforms.uSeed = dials.seed;
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>\n${WAVES}`)
      .replace('#include <begin_vertex>', `
        vec3 transformed = vec3(position);
        float tall = length(modelMatrix[1].xyz);
        float crest = ${solid ? 'step(0.5, position.y)' : '1.0'};
        transformed.y += crest * lift(position.x) / tall;
        vUnder = ${solid ? '(1.0 - position.y) * tall' : '0.0'};
        vPool = vec2(position.x + uSeed, position.y * tall + position.z * 0.6);`);
    if (!caustics) return;
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>\n${DEPTHS}`)
      .replace('#include <color_fragment>', `
        #include <color_fragment>
        float deep = clamp(vUnder / 3.6, 0.0, 1.0);
        diffuseColor.rgb *= mix(vec3(1.35, 1.2, 1.1), vec3(0.34, 0.5, 0.66), deep);
        diffuseColor.a = mix(diffuseColor.a - 0.14, diffuseColor.a + 0.14, deep);`)
      .replace('#include <emissivemap_fragment>', `
        #include <emissivemap_fragment>
        float net = weave(vPool * vec2(0.34, 0.27)) * 0.75 + weave(vPool * vec2(0.21, 0.4) + 0.37) * 0.45;
        totalEmissiveRadiance *= mix(1.5, 0.45, deep);
        totalEmissiveRadiance += vec3(0.3, 0.86, 0.76) * net * ${solid ? '0.34 * exp(-vUnder * 0.62)' : '0.42'};
        totalEmissiveRadiance += vec3(0.32, 0.8, 0.74) * exp(-vUnder * 9.0) * ${solid ? '0.55' : '0.0'};`);
  };
  // Two kinds of body are never the same program: say so to the cache.
  material.customProgramCacheKey = () => `tide ${solid ? 1 : 0} ${caustics ? 1 : 0}`;
  return material;
}

/** Stretches of water, made once and lent to each lock in turn, so a new lock never stops to compile. */
export class WaterRoom {
  readonly rigs: WaterRig[] = [];
  private readonly time: Dial = { value: 0 };

  constructor(count: number, ripples: THREE.Texture) {
    for (let i = 0; i < count; i += 1) {
      const dials = { time: this.time, rock: { value: 0 }, lean: { value: 0 }, seed: { value: i * 5.3 } };
      this.rigs.push({
        rock: dials.rock,
        lean: dials.lean,
        body: waving(new THREE.MeshStandardMaterial({ color: 0x1fa3ad, emissive: 0x0b4d58, emissiveIntensity: 0.8, transparent: true, opacity: 0.7, roughness: 0.12, normalMap: ripples, normalScale: new THREE.Vector2(0.55, 0.55), depthWrite: false }), dials, true, true),
        skin: waving(new THREE.MeshStandardMaterial({ color: 0x62d0d0, emissive: 0x11636c, emissiveIntensity: 0.6, transparent: true, opacity: 0.84, roughness: 0.06, normalMap: ripples, depthWrite: false }), dials, false, true),
        brim: waving(new THREE.MeshStandardMaterial({ color: 0xc9fbf4, emissive: 0x8af0e6, emissiveIntensity: 0.75, roughness: 0.3, normalMap: ripples }), dials, false, false),
      });
    }
  }

  tick(time: number): void {
    this.time.value = time;
  }
}
