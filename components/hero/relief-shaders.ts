export const vertex = /* glsl */ `#version 300 es
precision highp float;
in vec2 aLocal;     // position on the tile, -0.5..0.5
in vec4 aFace;      // x: +1 front / -1 back, y: 1 surface / 0 base, zw: side wall normal
in vec2 aOffset;    // tile centre in slab units
in vec4 aPose;      // x: flip angle, yzw: displacement

uniform mat4 modelMatrix, viewMatrix, projectionMatrix;
uniform sampler2D tMap;
uniform float uTile, uThickness, uAmp;

out vec2 vUv;
out vec2 vLocal;
out vec3 vWorld;
out vec3 vWall;
out mat3 vBasis;
flat out float vFace;

void main() {
  vFace = aFace.x;
  vLocal = vec2(aLocal.x * aFace.x, aLocal.y);
  // The back is mirrored so that it reads correctly once flipped.
  vUv = aOffset + vLocal * uTile + 0.5;
  // A blurrier mip level: the vertex grid is too coarse for the sharp edges.
  vec4 m = textureLod(tMap, vec2(vUv.x, 1.0 - vUv.y), 2.0);
  float h = aFace.x > 0.0 ? m.r : m.g;
  vec2 e = 0.5 - abs(aLocal);
  h *= smoothstep(0.0, 0.05, min(e.x, e.y));

  vec3 p = vec3(aLocal * uTile * 0.995, aFace.x * aFace.y * (uThickness * 0.5 + h * uAmp));
  float s = sin(aPose.x), c = cos(aPose.x);
  mat3 flip = mat3(c, 0.0, -s, 0.0, 1.0, 0.0, s, 0.0, c);
  vec4 world = modelMatrix * vec4(flip * p + vec3(aOffset, 0.0) + aPose.yzw, 1.0);

  // Columns: slab-space x, y and outward normal of this face, in world space.
  mat3 face = mat3(aFace.x, 0.0, 0.0, 0.0, 1.0, 0.0, 0.0, 0.0, aFace.x);
  vBasis = mat3(modelMatrix) * flip * face;
  vWall = mat3(modelMatrix) * flip * vec3(aFace.zw, 0.0);
  vWorld = world.xyz;
  gl_Position = projectionMatrix * viewMatrix * world;
}`;

export const fragment = /* glsl */ `#version 300 es
precision highp float;
in vec2 vUv;
in vec2 vLocal;
in vec3 vWorld;
in vec3 vWall;
in mat3 vBasis;
flat in float vFace;

uniform sampler2D tMap;
uniform vec3 uLight, uCamera;
uniform float uAmp, uTile;
uniform int uSteps;
out vec4 outColor;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x),
             mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
float height(vec2 uv) {
  vec4 m = texture(tMap, vec2(uv.x, 1.0 - uv.y));
  return vFace > 0.0 ? m.r : m.g;
}

void main() {
  bool wall = dot(vWall, vWall) > 0.25;
  vec4 m = texture(tMap, vec2(vUv.x, 1.0 - vUv.y));
  float h = vFace > 0.0 ? m.r : m.g;
  float wide = vFace > 0.0 ? m.b : m.a;

  float coarse = wall ? 0.4 : noise(vUv * 26.0 + vFace * 9.0);
  float grain = noise(vUv * 190.0);

  vec3 n;
  float ao = 1.0;
  if (wall) {
    n = normalize(vWall);
    ao = 0.6;
  } else {
    const float e = 1.5 / 768.0;
    vec2 g = vec2(height(vUv + vec2(e, 0)) - height(vUv - vec2(e, 0)),
                  height(vUv + vec2(0, e)) - height(vUv - vec2(0, e))) * uAmp / (2.0 * e);
    // Hand-worked surface: broad dents and fine grain.
    vec2 q = vUv * 26.0 + vFace * 9.0;
    g += (vec2(noise(q + vec2(0.35, 0)), noise(q + vec2(0, 0.35))) - coarse) * 0.42;
    g += (vec2(noise(vUv * 190.0 + vec2(0.5, 0)), noise(vUv * 190.0 + vec2(0, 0.5))) - grain) * 0.13;
    // Rounded tile edges
    vec2 a = abs(vLocal);
    g += sign(vLocal) * -smoothstep(0.455, 0.5, a) * 1.1;
    n = normalize(vBasis * vec3(-g, 1.0));
    ao = clamp(1.0 - (wide - h) * 1.5, 0.35, 1.0);
    ao *= mix(0.55, 1.0, smoothstep(0.0, 0.05, 0.5 - max(a.x, a.y)));
  }

  vec3 toLight = normalize(uLight - vWorld);
  vec3 toEye = normalize(uCamera - vWorld);

  // Relief casts shadows on itself: march the height map towards the light.
  float lit = 1.0;
  if (!wall) {
    vec3 l = toLight * vBasis;
    if (l.z > 0.02) {
      vec2 dir = l.xy / l.z * uAmp;
      float jitter = hash(gl_FragCoord.xy);
      float block = 0.0;
      for (int i = 0; i < uSteps; i++) {
        float t = (float(i) + jitter) / float(uSteps) * (1.05 - h);
        block = max(block, (height(vUv + dir * t) - h - t) * 5.0);
      }
      lit = 1.0 - clamp(block, 0.0, 1.0);
    } else {
      lit = 0.0;
    }
  }

  // Red laterite body, amber pigment worn away on the raised parts.
  vec3 clay = mix(vec3(0.22, 0.036, 0.016), vec3(0.34, 0.066, 0.028), coarse);
  vec3 amber = mix(vec3(0.86, 0.33, 0.022), vec3(1.0, 0.47, 0.045), coarse);
  float worn = smoothstep(0.80, 0.95, noise(vUv * 48.0) * 0.6 + grain * 0.5);
  float paint = wall ? 0.0 : smoothstep(0.3, 0.55, h) * (1.0 - worn * 0.75);
  vec3 base = mix(clay, amber, paint);

  float diffuse = max(dot(n, toLight), 0.0) * lit;
  vec3 halfway = normalize(toLight + toEye);
  float spec = pow(max(dot(n, halfway), 0.0), 26.0) * lit * mix(0.03, 0.09, paint);
  float rim = pow(1.0 - max(dot(n, toEye), 0.0), 3.0) * 0.12;
  vec3 ambient = mix(vec3(0.20, 0.15, 0.15), vec3(0.34, 0.33, 0.38), n.y * 0.5 + 0.5);

  vec3 col = base * (ambient * ao + diffuse * vec3(2.05, 1.85, 1.6));
  col += spec * vec3(1.0, 0.86, 0.66) + rim * vec3(0.9, 0.5, 0.2) * ao;
  col = col / (1.0 + max(max(col.r, col.g), col.b) * 0.22);
  outColor = vec4(pow(col, vec3(1.0 / 2.2)), 1.0);
}`;
