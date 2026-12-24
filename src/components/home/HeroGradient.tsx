"use client";

import React, { useEffect, useRef } from "react";

const VERT = `attribute vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }`;

const FRAG = `
precision highp float;
uniform vec2 uRes;
uniform vec2 uMouse;
uniform float uTime;

vec3 field(vec3 col, vec2 p, vec2 center, vec2 size, vec3 tint) {
  vec2 d = (p - center) / size;
  return mix(col, tint, exp(-dot(d, d) * 1.3));
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  float t = uTime * 0.25;
  float s = 0.5 + 0.5 * sin(uTime * 0.2);

  // gentle warp so the colours flow instead of sliding
  vec2 p = uv;
  p.x += 0.09 * sin(uv.y * 3.1 + t) + 0.05 * sin(uv.y * 5.7 - t);
  p.y += 0.11 * sin(uv.x * 2.7 - t) + 0.05 * sin(uv.x * 5.1 + t);

  // colours are pulled toward the cursor
  vec2 m = uv - uMouse;
  float near = exp(-dot(m, m) * 8.0);
  p += m * near * 0.45;

  vec3 col = vec3(0.11, 0.006, 0.16);
  col = field(col, p, vec2(0.50, 0.62), vec2(0.34, 0.42), vec3(0.24, 0.04, 0.34));
  col = field(col, p, vec2(0.04 + 0.14 * sin(t * 0.7), 0.04), vec2(0.38, 0.42),
              mix(vec3(0.78, 0.59, 0.27), vec3(0.70, 0.40, 0.30), s));
  col = field(col, p, vec2(0.98, 0.90 + 0.12 * sin(t * 0.9)), vec2(0.30, 0.38),
              mix(vec3(0.66, 0.47, 0.28), vec3(0.76, 0.58, 0.30), s));
  col = field(col, p, vec2(0.92 + 0.10 * cos(t * 0.8), 0.10), vec2(0.34, 0.44),
              mix(vec3(0.46, 0.09, 0.52), vec3(0.30, 0.10, 0.54), s));
  col = field(col, p, vec2(0.06, 0.92 + 0.08 * cos(t)), vec2(0.30, 0.40),
              mix(vec3(0.30, 0.09, 0.48), vec3(0.45, 0.08, 0.45), s));

  col += vec3(0.10, 0.07, 0.03) * near;
  // slight shade behind the stats
  col = mix(col, vec3(0.11, 0.006, 0.16), smoothstep(0.3, 0.0, uv.y) * 0.3);
  // fine dither to prevent banding
  col += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) * 0.02;
  gl_FragColor = vec4(col, 1.0);
}
`;

export function HeroGradient() {
    const ref = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = ref.current;
        const host = canvas?.parentElement;
        const gl = canvas?.getContext("webgl");
        if (!canvas || !host || !gl) return;

        const program = gl.createProgram()!;
        [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]].forEach(([type, src]) => {
            const shader = gl.createShader(type as number)!;
            gl.shaderSource(shader, src as string);
            gl.compileShader(shader);
            gl.attachShader(program, shader);
        });
        gl.linkProgram(program);
        if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
        gl.useProgram(program);

        gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
        const loc = gl.getAttribLocation(program, "p");
        gl.enableVertexAttribArray(loc);
        gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

        const uRes = gl.getUniformLocation(program, "uRes");
        const uMouse = gl.getUniformLocation(program, "uMouse");
        const uTime = gl.getUniformLocation(program, "uTime");

        const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        let tx = 0.5, ty = 0.5, x = tx, y = ty, frame = 0;

        const draw = (ms: number) => {
            x += (tx - x) * 0.06;
            y += (ty - y) * 0.06;
            gl.uniform2f(uMouse, x, y);
            gl.uniform1f(uTime, ms / 1000);
            gl.drawArrays(gl.TRIANGLES, 0, 3);
            if (!still) frame = requestAnimationFrame(draw);
        };

        const resize = () => {
            canvas.width = canvas.clientWidth;
            canvas.height = canvas.clientHeight;
            gl.viewport(0, 0, canvas.width, canvas.height);
            gl.uniform2f(uRes, canvas.width, canvas.height);
            if (still) draw(0);
        };

        const onMove = (e: PointerEvent) => {
            const r = host.getBoundingClientRect();
            tx = (e.clientX - r.left) / r.width;
            ty = 1 - (e.clientY - r.top) / r.height;
        };

        const observer = new ResizeObserver(resize);
        observer.observe(canvas);
        resize();
        if (!still) {
            host.addEventListener("pointermove", onMove);
            frame = requestAnimationFrame(draw);
        }

        return () => {
            observer.disconnect();
            host.removeEventListener("pointermove", onMove);
            cancelAnimationFrame(frame);
        };
    }, []);

    return (
        <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />
    );
}