"use client";

import { useEffect, useRef } from "react";

/**
 * Ultra-lightweight client-only WebGL orbital halo rendered behind the Marketing Channels hub orb.
 * Dynamically imported (`next/dynamic` ssr:false) on desktop only; gracefully exits on no-WebGL/reduced-motion.
 */
export default function HubOrbWebGL() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const gl = canvas.getContext("webgl", { alpha: true, antialias: true });
    if (!gl) return;

    const vsSource = `
      attribute vec2 a_pos;
      attribute float a_phase;
      uniform float u_time;
      varying float v_alpha;
      void main() {
        float ang = a_phase + u_time * 0.45;
        vec2 rotated = vec2(
          a_pos.x * cos(ang) - a_pos.y * sin(ang),
          (a_pos.x * sin(ang) + a_pos.y * cos(ang)) * 0.72
        );
        gl_Position = vec4(rotated, 0.0, 1.0);
        gl_PointSize = 3.2 + sin(u_time * 1.5 + a_phase) * 1.1;
        v_alpha = 0.25 + 0.35 * (0.5 + 0.5 * sin(ang));
      }
    `;
    const fsSource = `
      precision mediump float;
      varying float v_alpha;
      void main() {
        float d = distance(gl_PointCoord, vec2(0.5));
        if (d > 0.5) discard;
        gl_FragColor = vec4(0.07, 0.5, 0.36, v_alpha * (1.0 - d * 1.6));
      }
    `;

    const compile = (type: number, src: string) => {
      const sh = gl.createShader(type);
      if (!sh) return null;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      return gl.getShaderParameter(sh, gl.COMPILE_STATUS) ? sh : null;
    };

    const vs = compile(gl.VERTEX_SHADER, vsSource);
    const fs = compile(gl.FRAGMENT_SHADER, fsSource);
    if (!vs || !fs) return;

    const prog = gl.createProgram();
    if (!prog) return;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;

    const points = 42;
    const data = new Float32Array(points * 3);
    for (let i = 0; i < points; i++) {
      const angle = (i / points) * Math.PI * 2;
      const radius = 0.68 + (i % 3) * 0.09;
      data[i * 3] = Math.cos(angle) * radius;
      data[i * 3 + 1] = Math.sin(angle) * radius;
      data[i * 3 + 2] = angle;
    }

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);

    gl.useProgram(prog);
    const posLoc = gl.getAttribLocation(prog, "a_pos");
    const phaseLoc = gl.getAttribLocation(prog, "a_phase");
    const timeLoc = gl.getUniformLocation(prog, "u_time");

    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 12, 0);
    gl.enableVertexAttribArray(phaseLoc);
    gl.vertexAttribPointer(phaseLoc, 1, gl.FLOAT, false, 12, 8);

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

    let rafId = 0;
    let active = true;
    const start = performance.now();

    const observer = new IntersectionObserver(
      (entries) => {
        active = entries[0]?.isIntersecting ?? false;
      },
      { threshold: 0.05 },
    );
    observer.observe(canvas);

    const render = (now: number) => {
      if (active && document.visibilityState === "visible") {
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.uniform1f(timeLoc, (now - start) / 1000);
        gl.drawArrays(gl.POINTS, 0, points);
      }
      rafId = requestAnimationFrame(render);
    };
    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      width={280}
      height={280}
      aria-hidden="true"
      className="pointer-events-none absolute -inset-7 hidden h-[calc(100%+56px)] w-[calc(100%+56px)] lg:block"
    />
  );
}
