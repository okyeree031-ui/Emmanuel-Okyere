import { useFrame } from "@react-three/fiber";
import { useLayoutEffect, useMemo, useRef } from "react";
import {
  AdditiveBlending,
  BufferGeometry,
  CanvasTexture,
  Color,
  ConeGeometry,
  DoubleSide,
  Float32BufferAttribute,
  type Group,
  type InstancedMesh,
  Matrix4,
  Object3D,
  type Points,
  RepeatWrapping,
  SphereGeometry,
  SRGBColorSpace,
} from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

const PALETTE = {
  whale: "#2b5672",
  whaleBelly: "#cfe3e6",
  sand: "#c2ab82",
  wood: "#5a4636",
  woodDark: "#3a2c22",
  glow: "#7ff3e6",
  coral: ["#ff7a59", "#ff5d8f", "#ffc857"],
  fish: ["#ff8a5c", "#ffc857", "#7ff3e6", "#ffffff"],
};

/** Small seeded generator so every visit grows the same reef. */
function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function useGlowTexture() {
  return useMemo(() => {
    const c = document.createElement("canvas");
    c.width = c.height = 128;
    const ctx = c.getContext("2d");
    if (ctx) {
      const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
      g.addColorStop(0, "rgba(255,255,255,1)");
      g.addColorStop(0.4, "rgba(255,255,255,0.35)");
      g.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 128, 128);
    }
    return new CanvasTexture(c);
  }, []);
}

function useSandTexture() {
  return useMemo(() => {
    const c = document.createElement("canvas");
    c.width = c.height = 256;
    const ctx = c.getContext("2d");
    const rnd = mulberry32(7);
    if (ctx) {
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, 256, 256);
      for (let i = 0; i < 5000; i++) {
        const v = 150 + Math.floor(rnd() * 105);
        ctx.fillStyle = `rgb(${v},${v - 8},${v - 24})`;
        ctx.fillRect(rnd() * 256, rnd() * 256, 1 + rnd() * 2, 1 + rnd() * 2);
      }
    }
    const tex = new CanvasTexture(c);
    tex.colorSpace = SRGBColorSpace;
    tex.wrapS = tex.wrapT = RepeatWrapping;
    tex.repeat.set(4, 3);
    return tex;
  }, []);
}

function SandMound({ y = -2.9, scale = [3.6, 0.8, 2.6] as [number, number, number], color = PALETTE.sand }) {
  const map = useSandTexture();
  return (
    <mesh position={[0, y, 0]} scale={scale}>
      <sphereGeometry args={[1, 32, 16]} />
      <meshStandardMaterial color={color} map={map} roughness={1} />
    </mesh>
  );
}

/** Soft light falling from the surface. */
export function SunGlow() {
  const map = useGlowTexture();
  return (
    <mesh position={[-1, 4.5, -4]} scale={[14, 9, 1]}>
      <planeGeometry />
      <meshBasicMaterial
        map={map}
        color="#c8f6ff"
        transparent
        opacity={0.5}
        depthWrite={false}
        blending={AdditiveBlending}
        fog={false}
      />
    </mesh>
  );
}

export function Whale() {
  const root = useRef<Group>(null);
  const tail = useRef<Group>(null);
  const fluke = useRef<Group>(null);
  const finL = useRef<Group>(null);
  const finR = useRef<Group>(null);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (root.current) {
      root.current.position.y = Math.sin(t * 0.5) * 0.35;
      root.current.rotation.z = Math.sin(t * 0.5 + 1.2) * 0.09;
      root.current.rotation.y = 0.55 + Math.sin(t * 0.22) * 0.18;
    }
    if (tail.current) tail.current.rotation.z = Math.sin(t * 1.1) * 0.16;
    if (fluke.current) fluke.current.rotation.z = Math.sin(t * 1.1 - 0.9) * 0.32;
    if (finL.current) finL.current.rotation.x = 0.5 + Math.sin(t * 0.8) * 0.2;
    if (finR.current) finR.current.rotation.x = -0.5 - Math.sin(t * 0.8) * 0.2;
  });

  const skin = <meshStandardMaterial color={PALETTE.whale} roughness={0.55} metalness={0.1} />;

  return (
    <group ref={root} scale={0.95}>
      {/* body, head toward -x */}
      <mesh scale={[2.6, 1, 0.95]}>
        <sphereGeometry args={[1, 32, 20]} />
        {skin}
      </mesh>
      <mesh position={[-0.1, -0.32, 0]} scale={[2.46, 0.84, 0.9]}>
        <sphereGeometry args={[1, 32, 20]} />
        <meshStandardMaterial color={PALETTE.whaleBelly} roughness={0.7} />
      </mesh>
      {[1, -1].map((s) => (
        <mesh key={s} position={[-1.95, -0.02, 0.6 * s]}>
          <sphereGeometry args={[0.07, 12, 12]} />
          <meshStandardMaterial color="#0b1a24" roughness={0.2} />
        </mesh>
      ))}
      <mesh position={[1.0, 0.92, 0]} rotation={[0, 0, -0.5]} scale={[1, 1, 0.3]}>
        <coneGeometry args={[0.3, 0.55, 12]} />
        {skin}
      </mesh>
      <group ref={finL} position={[-0.9, -0.5, 0.8]} rotation={[0.5, 0.4, 0]}>
        <mesh position={[0.2, 0, 0.55]} scale={[0.4, 0.07, 0.8]}>
          <sphereGeometry args={[1, 16, 12]} />
          {skin}
        </mesh>
      </group>
      <group ref={finR} position={[-0.9, -0.5, -0.8]} rotation={[-0.5, -0.4, 0]}>
        <mesh position={[0.2, 0, -0.55]} scale={[0.4, 0.07, 0.8]}>
          <sphereGeometry args={[1, 16, 12]} />
          {skin}
        </mesh>
      </group>
      <group ref={tail} position={[1.5, 0.05, 0]}>
        <mesh position={[1.25, 0, 0]} rotation={[0, 0, -Math.PI / 2]} scale={[1, 1, 0.8]}>
          <coneGeometry args={[0.78, 3, 24]} />
          {skin}
        </mesh>
        <group ref={fluke} position={[2.65, 0, 0]}>
          {[1, -1].map((s) => (
            <mesh key={s} position={[0.2, 0, 0.6 * s]} rotation={[0, -0.5 * s, 0]} scale={[0.45, 0.07, 0.85]}>
              <sphereGeometry args={[1, 16, 12]} />
              {skin}
            </mesh>
          ))}
        </group>
      </group>
    </group>
  );
}

function buildBranches(seed: number, depth: number) {
  const rnd = mulberry32(seed);
  const out: Matrix4[] = [];
  const root = new Object3D();
  const grow = (parent: Object3D, len: number, radius: number, d: number, spread: number) => {
    const node = new Object3D();
    node.rotation.set((rnd() - 0.5) * spread, rnd() * Math.PI * 2, (rnd() - 0.5) * spread);
    parent.add(node);
    const seg = new Object3D();
    seg.position.y = len / 2;
    seg.scale.set(radius, len, radius);
    node.add(seg);
    root.updateWorldMatrix(false, true);
    out.push(seg.matrixWorld.clone());
    if (d <= 0) return;
    const kids = 2 + Math.floor(rnd() * 2);
    for (let k = 0; k < kids; k++) {
      const anchor = new Object3D();
      anchor.position.y = len * (0.55 + rnd() * 0.45);
      node.add(anchor);
      grow(anchor, len * 0.72, radius * 0.7, d - 1, 1.7);
    }
  };
  grow(root, 0.9, 0.13, 3, 0.3);
  return out;
}

function BranchCoral({ seed, color, position, scale = 1 }: { seed: number; color: string; position: [number, number, number]; scale?: number }) {
  const ref = useRef<InstancedMesh>(null);
  const matrices = useMemo(() => buildBranches(seed, 3), [seed]);
  useLayoutEffect(() => {
    const mesh = ref.current;
    if (!mesh) return;
    matrices.forEach((m, i) => mesh.setMatrixAt(i, m));
    mesh.instanceMatrix.needsUpdate = true;
    mesh.computeBoundingSphere();
  }, [matrices]);
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, matrices.length]} position={position} scale={scale}>
      <cylinderGeometry args={[0.7, 1, 1, 7]} />
      <meshStandardMaterial color={color} roughness={0.6} emissive={color} emissiveIntensity={0.18} />
    </instancedMesh>
  );
}

const TENTACLES = 14;

function Anemone({ position, color, phase, scale = 1 }: { position: [number, number, number]; color: string; phase: number; scale?: number }) {
  const pivots = useRef<(Group | null)[]>([]);
  useFrame(({ clock }) => {
    // 0 = closed (tentacles upright), 1 = fully open
    const open = Math.sin(clock.elapsedTime * 0.8 + phase) * 0.5 + 0.5;
    pivots.current.forEach((p, i) => {
      if (p) p.rotation.z = 0.12 + open * 0.95 + Math.sin(clock.elapsedTime * 2 + i) * 0.05;
    });
  });
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.2, 0]}>
        <cylinderGeometry args={[0.24, 0.34, 0.45, 12]} />
        <meshStandardMaterial color="#8a3f6b" roughness={0.7} />
      </mesh>
      {Array.from({ length: TENTACLES }, (_, i) => (
        <group key={i} position={[0, 0.4, 0]} rotation={[0, (i / TENTACLES) * Math.PI * 2, 0]}>
          <group
            ref={(el) => {
              pivots.current[i] = el;
            }}
          >
            <mesh position={[0, 0.34, 0]}>
              <capsuleGeometry args={[0.045, 0.6, 3, 6]} />
              <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.55} roughness={0.4} />
            </mesh>
          </group>
        </group>
      ))}
    </group>
  );
}

export function Reef() {
  const [c0 = "#ff7a59", c1 = "#ff5d8f", c2 = "#ffc857"] = PALETTE.coral;
  return (
    <group position={[0, 0.4, 0]}>
      <SandMound />
      <BranchCoral seed={11} color={c0} position={[-1.5, -2.3, -0.4]} scale={1.5} />
      <BranchCoral seed={23} color={c1} position={[1.5, -2.3, -0.9]} scale={1.7} />
      <BranchCoral seed={42} color={c2} position={[0.1, -2.2, -1.6]} scale={1.2} />
      <Anemone position={[-0.5, -2.05, 1.3]} color={PALETTE.glow} phase={0} scale={1.25} />
      <Anemone position={[0.9, -2.15, 1.6]} color="#ff9ad5" phase={1.6} />
      <Anemone position={[2.0, -2.3, 0.7]} color={PALETTE.glow} phase={3.1} scale={0.9} />
      <Anemone position={[-2.1, -2.3, 0.9]} color="#ffd27a" phase={4.4} scale={1.05} />
    </group>
  );
}

function useFishGeometry() {
  return useMemo(() => {
    const body = new SphereGeometry(0.5, 8, 6);
    body.scale(1, 0.5, 0.28);
    const tail = new ConeGeometry(0.28, 0.4, 4);
    tail.rotateZ(-Math.PI / 2);
    tail.scale(1, 1, 0.2);
    tail.translate(-0.62, 0, 0);
    const merged: BufferGeometry = mergeGeometries([body, tail]) ?? body;
    merged.rotateY(-Math.PI / 2); // nose toward +z so lookAt steers it
    return merged;
  }, []);
}

export function FishSchool({ count }: { count: number }) {
  const ref = useRef<InstancedMesh>(null);
  const geometry = useFishGeometry();
  const fish = useMemo(() => {
    const rnd = mulberry32(99);
    return Array.from({ length: count }, (_, i) => ({
      angle: rnd() * Math.PI * 2,
      rx: 1.6 + rnd() * 1.9,
      rz: 0.9 + rnd() * 1.6,
      y: (rnd() - 0.5) * 3.2,
      speed: (0.25 + rnd() * 0.25) * (i % 6 === 0 ? -1 : 1),
      size: 0.22 + rnd() * 0.22,
      bob: rnd() * 6,
    }));
  }, [count]);
  const dummy = useMemo(() => new Object3D(), []);

  useLayoutEffect(() => {
    const mesh = ref.current;
    if (!mesh) return;
    const c = new Color();
    fish.forEach((_, i) => {
      mesh.setColorAt(i, c.set(PALETTE.fish[i % PALETTE.fish.length] ?? "#ffffff"));
    });
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [fish]);

  useFrame(({ clock }) => {
    const mesh = ref.current;
    if (!mesh) return;
    const t = clock.elapsedTime;
    fish.forEach((f, i) => {
      const a = f.angle + t * f.speed;
      const ahead = a + 0.08 * Math.sign(f.speed);
      const y = f.y + Math.sin(t * 0.9 + f.bob) * 0.18;
      dummy.position.set(Math.cos(a) * f.rx, y, Math.sin(a) * f.rz);
      dummy.lookAt(Math.cos(ahead) * f.rx, y, Math.sin(ahead) * f.rz);
      dummy.rotateY(Math.sin(t * 6 + f.bob) * 0.18);
      dummy.scale.setScalar(f.size);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={ref} args={[geometry, undefined, count]} frustumCulled={false}>
      <meshStandardMaterial roughness={0.35} metalness={0.3} />
    </instancedMesh>
  );
}

export function Shipwreck() {
  const lamp = useRef<Group>(null);
  useFrame(({ clock }) => {
    if (lamp.current) lamp.current.scale.setScalar(1 + Math.sin(clock.elapsedTime * 1.6) * 0.12);
  });
  const wood = <meshStandardMaterial color={PALETTE.wood} roughness={0.9} side={DoubleSide} />;
  const dark = <meshStandardMaterial color={PALETTE.woodDark} roughness={1} />;
  const glowMat = (
    <meshStandardMaterial color={PALETTE.glow} emissive={PALETTE.glow} emissiveIntensity={2.4} toneMapped={false} />
  );
  return (
    <group position={[0, 0.3, 0]}>
      <SandMound y={-3} scale={[4.2, 0.9, 2.8]} color="#7d7a6a" />
      <group position={[0, -1.15, 0]} rotation={[0.08, -0.45, 0.2]} scale={0.85}>
        {/* hull: lower half of a stretched sphere */}
        <mesh scale={[3.3, 1.35, 1.05]}>
          <sphereGeometry args={[1, 28, 14, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2]} />
          {wood}
        </mesh>
        <mesh position={[0, -0.12, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={[3.2, 1, 1]}>
          <circleGeometry args={[1, 28]} />
          {dark}
        </mesh>
        {/* stern cabin */}
        <mesh position={[2.0, 0.3, 0]}>
          <boxGeometry args={[1.3, 0.85, 1.25]} />
          {wood}
        </mesh>
        {[-0.35, 0.35].map((z) => (
          <mesh key={z} position={[1.34, 0.35, z]}>
            <sphereGeometry args={[0.11, 12, 12]} />
            {glowMat}
          </mesh>
        ))}
        {/* portholes */}
        {[-1.8, -0.9, 0, 0.9].map((x) => (
          <mesh key={x} position={[x, -0.42, Math.sqrt(1 - (x / 3.3) ** 2) * 0.98]}>
            <sphereGeometry args={[0.09, 10, 10]} />
            {glowMat}
          </mesh>
        ))}
        {/* masts */}
        <mesh position={[-0.6, 1.5, 0]}>
          <cylinderGeometry args={[0.07, 0.1, 3.4, 8]} />
          {dark}
        </mesh>
        <mesh position={[-0.6, 2.3, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.04, 0.04, 2, 6]} />
          {dark}
        </mesh>
        <mesh position={[-0.6, 1.5, 0]} rotation={[0, Math.PI / 2, 0]}>
          <planeGeometry args={[1.7, 1.5, 4, 4]} />
          <meshStandardMaterial color="#b9cfca" roughness={1} transparent opacity={0.55} side={DoubleSide} />
        </mesh>
        <mesh position={[0.95, 0.75, 0]} rotation={[0, 0, -0.55]}>
          <cylinderGeometry args={[0.06, 0.09, 2, 8]} />
          {dark}
        </mesh>
        {/* bowsprit */}
        <mesh position={[-3.3, 0.05, 0]} rotation={[0, 0, 1.25]}>
          <cylinderGeometry args={[0.04, 0.07, 1.5, 6]} />
          {dark}
        </mesh>
        <group ref={lamp} position={[0.3, 0.15, 0]}>
          <mesh>
            <sphereGeometry args={[0.16, 16, 16]} />
            <meshStandardMaterial color="#ffb36b" emissive="#ff9a4d" emissiveIntensity={3} toneMapped={false} />
          </mesh>
        </group>
        <pointLight position={[0.3, 0.5, 0.4]} color="#ffa55c" intensity={6} distance={6} />
        <pointLight position={[-1.2, 0.2, 1.6]} color={PALETTE.glow} intensity={9} distance={8} />
      </group>
    </group>
  );
}

export function Bubbles({ count }: { count: number }) {
  const ref = useRef<InstancedMesh>(null);
  const bubbles = useMemo(() => {
    const rnd = mulberry32(5);
    return Array.from({ length: count }, () => ({
      x: (rnd() - 0.5) * (rnd() < 0.6 ? 1.6 : 5),
      z: (rnd() - 0.5) * 2.5,
      offset: rnd() * 11,
      speed: 0.5 + rnd() * 0.9,
      size: 0.05 + rnd() * rnd() * 0.24,
      wobble: rnd() * 6,
    }));
  }, [count]);
  const dummy = useMemo(() => new Object3D(), []);

  useFrame(({ clock }) => {
    const mesh = ref.current;
    if (!mesh) return;
    const t = clock.elapsedTime;
    bubbles.forEach((b, i) => {
      const y = ((b.offset + t * b.speed) % 11) - 5.5;
      dummy.position.set(b.x + Math.sin(t * 1.8 + b.wobble) * 0.16, y, b.z);
      dummy.scale.setScalar(b.size * (1 + (y + 5.5) * 0.05));
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={ref} args={[undefined, undefined, count]} frustumCulled={false}>
      <sphereGeometry args={[1, 16, 12]} />
      <meshStandardMaterial
        color="#e6fbff"
        emissive="#7fd8e8"
        emissiveIntensity={0.35}
        roughness={0.08}
        metalness={0.3}
        transparent
        opacity={0.5}
        depthWrite={false}
      />
    </instancedMesh>
  );
}

/** Drifting particles through the whole water column. */
export function MarineSnow({ count, height }: { count: number; height: number }) {
  const ref = useRef<Points>(null);
  const map = useGlowTexture();
  const geometry = useMemo(() => {
    const rnd = mulberry32(3);
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (rnd() - 0.5) * 22;
      pos[i * 3 + 1] = 8 - rnd() * height;
      pos[i * 3 + 2] = -8 + rnd() * 14;
    }
    const g = new BufferGeometry();
    g.setAttribute("position", new Float32BufferAttribute(pos, 3));
    return g;
  }, [count, height]);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.elapsedTime;
    ref.current.position.set(Math.sin(t * 0.12) * 0.6, Math.sin(t * 0.07) * 0.5, 0);
  });

  return (
    <points ref={ref} geometry={geometry} frustumCulled={false}>
      <pointsMaterial
        map={map}
        color="#d6f6ff"
        size={0.09}
        sizeAttenuation
        transparent
        opacity={0.7}
        depthWrite={false}
        blending={AdditiveBlending}
      />
    </points>
  );
}

const JELLY_TENTACLES = 9;

function Jellyfish({ position, color, scale = 1, phase }: { position: [number, number, number]; color: string; scale?: number; phase: number }) {
  const root = useRef<Group>(null);
  const bell = useRef<Group>(null);
  const tentacles = useRef<(Group | null)[]>([]);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime + phase;
    const pulse = Math.sin(t * 1.6);
    if (root.current) {
      root.current.position.y = position[1] + Math.sin(t * 0.45) * 0.6;
      root.current.position.x = position[0] + Math.sin(t * 0.3) * 0.3;
      root.current.rotation.z = Math.sin(t * 0.5) * 0.15;
    }
    if (bell.current) bell.current.scale.set(1 + pulse * 0.1, 1 - pulse * 0.12, 1 + pulse * 0.1);
    tentacles.current.forEach((g, i) => {
      if (g) g.rotation.x = 0.12 + pulse * 0.1 + Math.sin(t * 1.3 + i) * 0.08;
    });
  });
  return (
    <group ref={root} position={position} scale={scale}>
      <group ref={bell}>
        <mesh scale={[1, 0.8, 1]}>
          <sphereGeometry args={[0.9, 24, 14, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={0.7}
            roughness={0.25}
            transparent
            opacity={0.72}
            side={DoubleSide}
            depthWrite={false}
          />
        </mesh>
        <mesh position={[0, 0.12, 0]} scale={[0.55, 0.5, 0.55]}>
          <sphereGeometry args={[0.9, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color="#ffffff" emissive={color} emissiveIntensity={1.4} transparent opacity={0.6} />
        </mesh>
      </group>
      {Array.from({ length: JELLY_TENTACLES }, (_, i) => (
        <group key={i} rotation={[0, (i / JELLY_TENTACLES) * Math.PI * 2, 0]}>
          <group
            position={[0, 0, 0.6]}
            ref={(el) => {
              tentacles.current[i] = el;
            }}
          >
            <mesh position={[0, -0.95 - (i % 3) * 0.2, 0]}>
              <cylinderGeometry args={[0.03, 0.008, 1.9 + (i % 3) * 0.4, 5]} />
              <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.9} transparent opacity={0.8} />
            </mesh>
          </group>
        </group>
      ))}
      <pointLight color={color} intensity={4} distance={5} position={[0, -0.3, 0]} />
    </group>
  );
}

/** Bioluminescent jellyfish drifting in the dark. */
export function JellyBloom() {
  return (
    <group>
      <Jellyfish position={[0, 0.8, 0]} color="#ff8fc7" scale={1.35} phase={0} />
      <Jellyfish position={[-1.9, -1.2, -1]} color={PALETTE.glow} scale={0.85} phase={2.1} />
      <Jellyfish position={[1.8, -1.6, 0.6]} color="#ffc27a" scale={0.7} phase={4.2} />
    </group>
  );
}
