export const vertexShader = `
uniform float uTime;
uniform float uExpansion;
uniform float uTension;
uniform float uSize;

attribute float aScale;
attribute vec3 aRandomness;

varying vec3 vColor;

void main() {
  vec3 pos = position;
  
  // Expansion effect: Move particles away from center
  // We can use a power function to make it feel like an explosion or expansion
  pos *= uExpansion;

  // Tension effect: Add vibration/jitter when tension is high
  pos += aRandomness * sin(uTime * 10.0 + pos.x) * uTension * 0.1;

  vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
  gl_Position = projectionMatrix * mvPosition;

  // Size attenuation
  gl_PointSize = uSize * aScale * (1.0 / -mvPosition.z);
}
`;

export const fragmentShader = `
uniform vec3 uColor;

void main() {
  // Circular particle
  float strength = distance(gl_PointCoord, vec2(0.5));
  strength = 1.0 - strength;
  strength = pow(strength, 3.0);

  vec3 color = uColor * strength;
  
  // Make it transparent at edges
  if (strength < 0.01) discard;

  gl_FragColor = vec4(color, strength);
}
`;
