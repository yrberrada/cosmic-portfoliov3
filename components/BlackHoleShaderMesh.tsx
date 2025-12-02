// components/BlackHoleShaderMesh.tsx
"use client";

import React, { useEffect, useRef } from "react";

export default function BlackHoleShaderMesh() {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const gl = canvas.getContext("webgl2", {
            antialias: true,
            alpha: true,
            premultipliedAlpha: false,
        });

        if (!gl) {
            console.error("WebGL2 not supported");
            return;
        }

        const vertexShaderSource = `#version 300 es
        precision highp float;

        void main() {
            // Fullscreen triangle via gl_VertexID
            float x = float((gl_VertexID & 1) << 2);
            float y = float((gl_VertexID & 2) << 1);
            gl_Position = vec4(x - 1.0, y - 1.0, 0.0, 1.0);
        }
        `;

        const fragmentShaderSource = `#version 300 es
        precision highp float;

        uniform vec2  iResolution;
        uniform float iTime;
        uniform vec2  iMouse;
        uniform int   iFrame;

        out vec4 fragColor;

        // ---------------- Noise helpers ----------------
        float hash(vec2 p) {
            p = fract(p * vec2(234.34, 435.345));
            p += dot(p, p + 34.23);
            return fract(p.x * p.y);
        }

        float noise(vec2 p) {
            vec2 i = floor(p);
            vec2 f = fract(p);
            f = f * f * (3.0 - 2.0 * f);

            float a = hash(i);
            float b = hash(i + vec2(1.0, 0.0));
            float c = hash(i + vec2(0.0, 1.0));
            float d = hash(i + vec2(1.0, 1.0));

            return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
        }

        float fbm(vec2 p) {
            float value = 0.0;
            float amplitude = 0.5;
            for (int i = 0; i < 6; i++) {
                value += amplitude * noise(p);
                p *= 2.1;
                amplitude *= 0.5;
            }
            return value;
        }

        // -------------- Gravitational lensing ----------
        vec2 gravitationalLens(vec2 p, vec2 bhPos, float bhMass) {
            vec2 diff = p - bhPos;
            float r = length(diff);
            float rSchwarzschild = bhMass * 0.25;

            if (r < rSchwarzschild * 0.6) return bhPos;

            float deflection = (rSchwarzschild * rSchwarzschild) / (r * r);
            vec2 perpendicular = vec2(-diff.y, diff.x) / r;
            return p + perpendicular * deflection * 0.8;
        }

        void main() {
            vec2 frag = gl_FragCoord.xy;
            vec2 p = (2.0 * frag - iResolution.xy) / min(iResolution.x, iResolution.y);

            // Mouse-based subtle parallax
            vec2 mouseN = vec2(0.0);
            if (iResolution.x > 0.0 && iResolution.y > 0.0) {
                mouseN = (iMouse / iResolution - 0.5) * 2.0;
            }
            p += mouseN * 0.12;

            vec2 center = vec2(0.0, 0.0);
            vec2 toCenter = p - center;
            float dist = length(toCenter);
            float angle = atan(toCenter.y, toCenter.x);

            // keep lens function for stars
            vec2 lensedP = gravitationalLens(p, center, 1.2);

            // Deep space background
            float grain = fbm(frag * 0.5 + iTime * 0.03) * 0.012;
            vec3 bgColor = vec3(0.005 + grain * 0.5);

            // ---------------- Starfield -------------------
            vec3 starColor = vec3(0.0);
            for (int i = 0; i < 200; i++) {
                float fi = float(i);
                vec2 starBase = vec2(
                    hash(vec2(fi * 12.345, fi * 67.89)) * 4.0 - 2.0,
                    hash(vec2(fi * 45.678, fi * 23.45)) * 4.0 - 2.0
                );

                float driftSpeed = 0.008;
                vec2 drift = normalize(center - starBase) * iTime * driftSpeed;
                starBase += drift;
                starBase = mod(starBase + 2.0, 4.0) - 2.0;

                vec2 starPos = gravitationalLens(starBase, center, 1.2);

                // Cursor gravity
                if (length(iMouse) > 0.0) {
                    vec2 cursorPos = (2.0 * iMouse - iResolution.xy) / min(iResolution.x, iResolution.y);
                    vec2 toCursor = cursorPos - starPos;
                    float cursorDist = length(toCursor);
                    if (cursorDist < 0.8) {
                        float strength = (0.8 - cursorDist);
                        starPos += normalize(toCursor) * 0.06 * strength;
                    }
                }

                float starDist = length(p - starPos);

                float starSize = hash(vec2(fi * 34.56, fi * 78.90)) * 0.002 + 0.0004;
                float star = smoothstep(starSize * 3.0, 0.0, starDist);
                star += smoothstep(starSize * 1.5, 0.0, starDist) * 0.5;

                float temp = hash(vec2(fi * 91.23, fi * 45.67));
                vec3 starTint;
                if (temp < 0.3) {
                    starTint = vec3(1.0, 0.7, 0.5);
                } else if (temp < 0.6) {
                    starTint = vec3(1.0, 0.95, 0.8);
                } else {
                    starTint = vec3(0.7, 0.85, 1.0);
                }

                float fadeRadius = 0.29;
                float fade = smoothstep(fadeRadius, fadeRadius + 0.2, length(starBase - center));
                star *= fade;

                float distToCenter = length(starPos - center);
                float redshift = smoothstep(0.7, 0.3, distToCenter) * 0.6;
                starTint = mix(starTint, vec3(1.0, 0.2, 0.05), redshift);

                float brightness = hash(vec2(fi * 12.34, fi * 56.78)) * 0.5 + 0.5;
                starColor += starTint * star * brightness * 0.6;
            }

            // -------------- Black hole core --------------
            float horizonRadius = 0.26;
            float horizonNoise  = fbm(p * 12.0 + iTime * 0.15) * 0.008;
            float horizon       = smoothstep(horizonRadius + horizonNoise, horizonRadius - 0.015, dist);

            float photonRadius = horizonRadius * 1.5;
            float photonRing   = smoothstep(0.015, 0.0, abs(dist - photonRadius)) * 0.5;
            vec3  photonColor  = vec3(0.6, 0.7, 1.0);

            float diskInner = 0.34;
            float diskOuter = 0.95;

            float rotationSpeed = 0.12;
            float diskAngle = angle - iTime * rotationSpeed;

            float dopplerBoost = pow((sin(diskAngle) * 0.5 + 0.5), 1.5) * 0.8 + 0.2;

            float radialDist = dist;
            float diskMask = smoothstep(diskInner - 0.03, diskInner, radialDist) *
                             smoothstep(diskOuter,      diskOuter - 0.08, radialDist);

            vec2  turbCoord   = vec2(diskAngle * 4.0, log(radialDist + 0.1) * 12.0) + iTime * 0.3;
            float turbulence  = fbm(turbCoord);
            turbulence        = pow(turbulence, 1.5);

            float tempGradient = smoothstep(diskOuter, diskInner, radialDist);
            tempGradient       = pow(tempGradient, 0.8);

            vec3 diskColorCold    = vec3(0.8, 0.1, 0.05);
            vec3 diskColorWarm    = vec3(1.0, 0.5, 0.15);
            vec3 diskColorHot     = vec3(1.0, 0.95, 0.8);
            vec3 diskColorBlazing = vec3(0.85, 0.9, 1.0);

            vec3 diskColor;
            if (tempGradient < 0.33) {
                diskColor = mix(diskColorCold, diskColorWarm, tempGradient * 3.0);
            } else if (tempGradient < 0.66) {
                diskColor = mix(diskColorWarm, diskColorHot, (tempGradient - 0.33) * 3.0);
            } else {
                diskColor = mix(diskColorHot, diskColorBlazing, (tempGradient - 0.66) * 3.0);
            }

            float diskBrightness = diskMask * turbulence * dopplerBoost;
            diskBrightness *= (0.5 + tempGradient * 0.5);

            float spiral1 = sin(diskAngle * 4.0 - radialDist * 12.0 + iTime * 0.4) * 0.5 + 0.5;
            float spiral2 = sin(diskAngle * 6.0 + radialDist * 8.0  - iTime * 0.6) * 0.5 + 0.5;
            spiral1 = pow(spiral1, 2.5);
            spiral2 = pow(spiral2, 3.0);
            diskBrightness *= (0.5 + spiral1 * 0.3 + spiral2 * 0.2);

            if (length(iMouse) > 0.0) {
                vec2 cursorPos = (2.0 * iMouse - iResolution.xy) / min(iResolution.x, iResolution.y);
                float cursorDist = length(p - cursorPos);
                float cursorHeat = smoothstep(0.35, 0.0, cursorDist) * diskMask * 0.6;
                diskBrightness += cursorHeat;
                diskColor = mix(diskColor, diskColorBlazing, cursorHeat);
            }

            vec3 diskEmission = diskColor * diskBrightness * 3.5;

            float innerGlow = smoothstep(diskInner + 0.2, diskInner, radialDist) *
                              smoothstep(0.0, 0.08, radialDist - horizonRadius);
            diskEmission += diskColorBlazing * innerGlow * 1.2;

            float atmosGlow = exp(-pow((radialDist - diskInner - 0.2) / 0.35, 2.0));
            atmosGlow *= smoothstep(horizonRadius + 0.1, horizonRadius + 0.25, radialDist);
            vec3 glowColor = mix(vec3(1.0, 0.4, 0.1), vec3(0.3, 0.5, 1.0), tempGradient);
            diskEmission += glowColor * atmosGlow * 0.8;

            float outerGlow = smoothstep(diskOuter + 0.3, diskOuter, radialDist);
            diskEmission += diskColorWarm * outerGlow * 0.3;

            // Composite
            vec3 color = bgColor;
            color += starColor * 0.8;
            color += diskEmission;
            color += photonColor * photonRing;

            color = mix(color, vec3(0.0), horizon);

            float vignette = smoothstep(1.8, 0.5, length(p));
            color *= 0.7 + vignette * 0.3;

            color += (hash(frag + float(iFrame)) - 0.5) * 0.012;

            color = color / (color + vec3(0.8));
            color = pow(color, vec3(0.85));

            fragColor = vec4(color, 1.0);
        }
        `;

        const compileShader = (source: string, type: number): WebGLShader | null => {
            const shader = gl.createShader(type);
            if (!shader) return null;
            gl.shaderSource(shader, source);
            gl.compileShader(shader);
            if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
                console.error("Shader compilation error:", gl.getShaderInfoLog(shader));
                gl.deleteShader(shader);
                return null;
            }
            return shader;
        };

        const vertexShader = compileShader(vertexShaderSource, gl.VERTEX_SHADER);
        const fragmentShader = compileShader(fragmentShaderSource, gl.FRAGMENT_SHADER);
        if (!vertexShader || !fragmentShader) return;

        const program = gl.createProgram();
        if (!program) return;

        gl.attachShader(program, vertexShader);
        gl.attachShader(program, fragmentShader);
        gl.linkProgram(program);
        if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
            console.error("Program linking error:", gl.getProgramInfoLog(program));
            gl.deleteProgram(program);
            return;
        }

        gl.useProgram(program);

        const uniforms = {
            iResolution: gl.getUniformLocation(program, "iResolution"),
            iTime: gl.getUniformLocation(program, "iTime"),
            iMouse: gl.getUniformLocation(program, "iMouse"),
            iFrame: gl.getUniformLocation(program, "iFrame"),
        };

        const vao = gl.createVertexArray();
        gl.bindVertexArray(vao);

        const mouse = { x: 0, y: 0 };

        const handleMouseMove = (e: MouseEvent) => {
            const rect = canvas.getBoundingClientRect();
            const dpr = window.devicePixelRatio || 1;
            mouse.x = (e.clientX - rect.left) * dpr;
            mouse.y = (rect.height - (e.clientY - rect.top)) * dpr;
        };

        const handleMouseLeave = () => {
            mouse.x = 0;
            mouse.y = 0;
        };

        canvas.addEventListener("mousemove", handleMouseMove);
        canvas.addEventListener("mouseleave", handleMouseLeave);

        const applySize = () => {
            const dpr = Math.min(2, Math.max(1, window.devicePixelRatio || 1));
            const rect = canvas.getBoundingClientRect();
            const w = Math.max(1, Math.floor(rect.width * dpr));
            const h = Math.max(1, Math.floor(rect.height * dpr));
            if (canvas.width !== w || canvas.height !== h) {
                canvas.width = w;
                canvas.height = h;
                gl.viewport(0, 0, w, h);
            }
        };

        const ro = new ResizeObserver(() => applySize());
        ro.observe(canvas);
        applySize();

        let frame = 0;
        const start = performance.now();
        let rafId: number;

        const render = (now: number) => {
            const t = (now - start) / 1000;
            frame++;

            applySize();
            gl.viewport(0, 0, canvas.width, canvas.height);
            gl.clearColor(0, 0, 0, 0);
            gl.clear(gl.COLOR_BUFFER_BIT);

            if (uniforms.iResolution)
                gl.uniform2f(uniforms.iResolution, canvas.width, canvas.height);
            if (uniforms.iTime) gl.uniform1f(uniforms.iTime, t);
            if (uniforms.iMouse) gl.uniform2f(uniforms.iMouse, mouse.x, mouse.y);
            if (uniforms.iFrame) gl.uniform1i(uniforms.iFrame, frame);

            gl.drawArrays(gl.TRIANGLES, 0, 3);

            rafId = requestAnimationFrame(render);
        };

        rafId = requestAnimationFrame(render);

        return () => {
            cancelAnimationFrame(rafId);
            canvas.removeEventListener("mousemove", handleMouseMove);
            canvas.removeEventListener("mouseleave", handleMouseLeave);
            try {
                ro.disconnect();
            } catch {}
            gl.deleteProgram(program);
            gl.deleteShader(vertexShader);
            gl.deleteShader(fragmentShader);
            if (vao) gl.deleteVertexArray(vao);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="w-full h-full block"
            style={{ display: "block" }}
        />
    );
}
