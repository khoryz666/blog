// A thin layer over WebGL2: programs, textures, meshes. Knows nothing about leaves.
import { PI, cos, hypot, max, min, sin } from "./math.js";

export function toolkit(canvas) {
  const gl = canvas.getContext("webgl2", { antialias: true, alpha: true, premultipliedAlpha: true, preserveDrawingBuffer: true });
  if (!gl) return null;

  const program = (vertex, fragment) => {
    const p = gl.createProgram();
    for (const [kind, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]]) {
      const s = gl.createShader(kind);
      gl.shaderSource(s, source); gl.compileShader(s); gl.attachShader(p, s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error("hongye: " + gl.getShaderInfoLog(s));
    }
    gl.linkProgram(p);
    const setters = {
      [gl.FLOAT]: (l, v) => gl.uniform1f(l, v), [gl.FLOAT_VEC2]: (l, v) => gl.uniform2fv(l, v), [gl.FLOAT_VEC3]: (l, v) => gl.uniform3fv(l, v),
      [gl.FLOAT_VEC4]: (l, v) => gl.uniform4fv(l, v), [gl.FLOAT_MAT3]: (l, v) => gl.uniformMatrix3fv(l, false, v), [gl.SAMPLER_2D]: (l, v) => gl.uniform1i(l, v),
    };
    const set = {};
    for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) {
      const { name, type } = gl.getActiveUniform(p, i), where = gl.getUniformLocation(p, name);
      set[name] = (v) => setters[type](where, v);
    }
    return (values) => { gl.useProgram(p); for (const k in values) set[k]?.(values[k]); };
  };

  const texture = (unit, w, h, format, type, data) => {
    const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texImage2D(gl.TEXTURE_2D, 0, format, w, h, 0, gl.RGBA, type, data);
    for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.LINEAR);
    for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE);
    return t;
  };

  // A small picture to draw into, no longer than `longest` on its long side.
  const picture = (unit, longest) => {
    const t = texture(unit, 4, 4, gl.RGBA8, gl.UNSIGNED_BYTE, null), frame = gl.createFramebuffer(); let w = 4, h = 4;
    gl.bindFramebuffer(gl.FRAMEBUFFER, frame); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);
    return {
      unit,
      fit(W, H) {
        const k = min(1, longest / max(W, H)); w = max(8, Math.round(W * k)); h = max(8, Math.round(H * k));
        gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
      },
      open() { gl.bindFramebuffer(gl.FRAMEBUFFER, frame); gl.viewport(0, 0, w, h); },
    };
  };

  // layout: numbers per attribute. Returns a function that draws it, optionally with fresh data.
  const mesh = (layout, data = []) => {
    const stride = layout.reduce((a, b) => a + b), vao = gl.createVertexArray(), buffer = gl.createBuffer(); let count = 0;
    const fill = (d, usage) => { gl.bindBuffer(gl.ARRAY_BUFFER, buffer); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(d), usage); count = d.length / stride; };
    gl.bindVertexArray(vao); fill(data, gl.STATIC_DRAW);
    layout.reduce((at, n, i) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, gl.FLOAT, false, stride * 4, at * 4); return at + n; }, 0);
    return (fresh) => { gl.bindVertexArray(vao); if (fresh) fill(fresh, gl.DYNAMIC_DRAW); gl.drawArrays(gl.TRIANGLES, 0, count); };
  };

  const none = gl.createVertexArray();
  const fullscreen = () => { gl.bindVertexArray(none); gl.drawArrays(gl.TRIANGLES, 0, 3); };
  return { gl, program, texture, picture, mesh, fullscreen };
}

// A round tube along 3D points. Each vertex: position 3, normal 3, along and around 2. kind 0 is bark, 1 is stem.
export function tube(points, radius, kind) {
  const last = points.length - 1, out = [];
  const rings = points.map((p, i) => {
    const a = points[max(0, i - 1)], b = points[min(last, i + 1)], l = hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l;
    return Array.from({ length: 13 }, (_, k) => {
      const q = (k / 12) * 2 * PI, n = [nx * cos(q), ny * cos(q), sin(q)];
      return [...p.map((v, j) => v + radius(i / last) * n[j]), ...n, i * 6 + points[0][0], k / 12 + 2 * kind];
    });
  });
  for (let i = 0; i < last; i++) for (let k = 0; k < 12; k++) {
    const [a, b, c, d] = [rings[i][k], rings[i][k + 1], rings[i + 1][k], rings[i + 1][k + 1]];
    out.push(...a, ...b, ...c, ...b, ...d, ...c);
  }
  return out;
}
