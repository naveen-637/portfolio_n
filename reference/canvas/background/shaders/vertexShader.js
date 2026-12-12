const vertexShader = `
float PI = 3.1415926535897932384626433832795;
varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, .999, 1.0);
}
`;
export default vertexShader;
