"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { prefersReducedMotion } from "@/lib/utils";

const NOISE = /* glsl */ `
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0);const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy));vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz);vec3 l=1.0-g;vec3 i1=min(g.xyz,l.zxy);vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx;vec3 x2=x0-i2+C.yyy;vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857;vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z);vec4 x_=floor(j*ns.z);vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy;vec4 y=y_*ns.x+ns.yyyy;vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy);vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0;vec4 s1=floor(b1)*2.0+1.0;vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x);vec3 p1=vec3(a0.zw,h.y);vec3 p2=vec3(a1.xy,h.z);vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
  vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0);m=m*m;
  return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}`;

const vertexShader = /* glsl */ `
uniform float uTime; uniform vec3 uPointer; uniform float uHover; uniform float uPixel;
varying float vDisp; varying float vFacing;
${NOISE}
void main(){
  vec3 n = normalize(position);
  float noise = snoise(n * 1.6 + vec3(uTime * 0.18));
  vec4 world = modelMatrix * vec4(position, 1.0);
  float d = distance(normalize(world.xyz), normalize(uPointer));
  float bulge = smoothstep(0.9, 0.0, d) * uHover;
  float disp = noise * 0.16 + bulge * 0.42;
  vec3 pos = position + n * disp;
  vDisp = disp;
  vec4 mv = modelViewMatrix * vec4(pos, 1.0);
  vFacing = clamp(dot(normalize(normalMatrix * n), vec3(0.0, 0.0, 1.0)), 0.0, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = (2.2 + bulge * 3.0) * uPixel * (3.6 / -mv.z);
}`;

const fragmentShader = /* glsl */ `
varying float vDisp; varying float vFacing;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float r = length(c);
  if (r > 0.5) discard;
  float soft = smoothstep(0.5, 0.0, r);
  vec3 teal = vec3(0.169, 0.749, 0.682);
  vec3 white = vec3(0.92, 0.95, 0.96);
  vec3 col = mix(white * 0.55, teal, clamp(vDisp * 3.2 + 0.25, 0.0, 1.0));
  float alpha = soft * (0.18 + vFacing * 0.82);
  gl_FragColor = vec4(col, alpha);
}`;

/** Fibonacci-sphere point cloud displaced by simplex noise; bulges toward the pointer; drag to spin. */
export default function SignalCore({ active }: { active: boolean }) {
  const mountRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef(active);
  const startRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    activeRef.current = active;
    if (active) startRef.current?.();
  }, [active]);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    const reduce = prefersReducedMotion();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: "high-performance" });
    } catch {
      mount.dataset.fallback = "true";
      return;
    }
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    renderer.setPixelRatio(dpr);
    mount.appendChild(renderer.domElement);
    renderer.domElement.style.touchAction = "pan-y";

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 50);
    camera.position.z = 4.6;

    const COUNT = window.innerWidth < 768 ? 2600 : 4200;
    const positions = new Float32Array(COUNT * 3);
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < COUNT; i++) {
      const y = 1 - (i / (COUNT - 1)) * 2;
      const radius = Math.sqrt(1 - y * y);
      const theta = golden * i;
      positions[i * 3] = Math.cos(theta) * radius * 1.15;
      positions[i * 3 + 1] = y * 1.15;
      positions[i * 3 + 2] = Math.sin(theta) * radius * 1.15;
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    const uniforms = {
      uTime: { value: 0 },
      uPointer: { value: new THREE.Vector3(0, 0, 1) },
      uHover: { value: 0 },
      uPixel: { value: dpr },
    };
    const material = new THREE.ShaderMaterial({
      uniforms,
      vertexShader,
      fragmentShader,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const points = new THREE.Points(geometry, material);

    const wire = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(0.62, 1)),
      new THREE.LineBasicMaterial({ color: 0x2bbfae, transparent: true, opacity: 0.35 }),
    );
    const group = new THREE.Group();
    group.add(points, wire);
    scene.add(group);

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = mount;
      renderer.setSize(w, h, false);
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";
      camera.aspect = w / Math.max(h, 1);
      camera.updateProjectionMatrix();
      render();
    };

    // Interaction
    const raycaster = new THREE.Raycaster();
    const sphere = new THREE.Sphere(new THREE.Vector3(), 1.15);
    const ndc = new THREE.Vector2();
    const hit = new THREE.Vector3();
    let hoverTarget = 0;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let velX = 0.0025;
    let velY = 0;

    const onMove = (e: PointerEvent) => {
      const r = mount.getBoundingClientRect();
      ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
      raycaster.setFromCamera(ndc, camera);
      if (raycaster.ray.intersectSphere(sphere, hit)) {
        uniforms.uPointer.value.copy(hit);
        hoverTarget = 1;
      } else hoverTarget = 0.35;
      if (dragging) {
        velY = (e.clientX - lastX) * 0.0009;
        velX = (e.clientY - lastY) * 0.0009;
        group.rotation.y += velY * 6;
        group.rotation.x += velX * 6;
        lastX = e.clientX;
        lastY = e.clientY;
      }
      if (reduce) {
        uniforms.uHover.value = hoverTarget;
        render();
      }
    };
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const onUp = () => (dragging = false);
    const onLeave = () => {
      hoverTarget = 0;
      dragging = false;
    };

    mount.addEventListener("pointermove", onMove);
    mount.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    mount.addEventListener("pointerleave", onLeave);

    function render() {
      renderer.render(scene, camera);
    }

    let raf = 0;
    let running = false;
    const clock = new THREE.Clock();
    const loop = () => {
      if (!activeRef.current) {
        running = false;
        return;
      }
      const dt = Math.min(clock.getDelta(), 0.05);
      uniforms.uTime.value += dt;
      uniforms.uHover.value += (hoverTarget - uniforms.uHover.value) * 0.06;
      if (!dragging) {
        velY += (0.0025 - velY) * 0.02;
        velX *= 0.95;
        group.rotation.y += velY;
        group.rotation.x += velX;
      }
      wire.rotation.y -= 0.004;
      wire.rotation.z += 0.002;
      render();
      raf = requestAnimationFrame(loop);
    };
    const start = () => {
      if (running || reduce) return;
      running = true;
      clock.getDelta();
      raf = requestAnimationFrame(loop);
    };
    startRef.current = start;

    const ro = new ResizeObserver(resize);
    ro.observe(mount);
    resize();
    if (activeRef.current) start();

    return () => {
      cancelAnimationFrame(raf);
      startRef.current = null;
      ro.disconnect();
      mount.removeEventListener("pointermove", onMove);
      mount.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      mount.removeEventListener("pointerleave", onLeave);
      geometry.dispose();
      material.dispose();
      wire.geometry.dispose();
      (wire.material as THREE.Material).dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={mountRef} className="absolute inset-0" data-cursor="image" data-cursor-label="Drag" />;
}
