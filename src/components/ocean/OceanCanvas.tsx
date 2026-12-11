import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { useRef, useState, type ReactNode } from "react";
import { Color, FogExp2 } from "three";

import { scrollState, SECTION_COUNT } from "./scroll-state";
import { Bubbles, FishSchool, JellyBloom, MarineSnow, Reef, Shipwreck, SunGlow, Whale } from "./creatures";

/** Vertical world distance between two scroll sections. */
const GAP = 14;
const CAMERA_Z = 9;
const SCROLL_DAMPING = 4;

// Water colour at each section, from sunlit surface down to the deep and back toward light.
const WATER = ["#1f8aa6", "#12677f", "#0b4a66", "#06304a", "#08263f", "#0e5570"].map((c) => new Color(c));

function sampleWater(p: number, out: Color) {
  const f = Math.min(Math.max(p, 0), 1) * (WATER.length - 1);
  const i = Math.min(Math.floor(f), WATER.length - 2);
  const a = WATER[i];
  const b = WATER[i + 1];
  if (a && b) out.copy(a).lerp(b, f - i);
  return out;
}

function Rig({ onReady }: { onReady: () => void }) {
  const smooth = useRef(scrollState.progress);
  const ready = useRef(false);
  const tmp = useRef(new Color());
  const scene = useThree((s) => s.scene);

  useFrame(({ camera }, delta) => {
    const dt = Math.min(delta, 0.05);
    smooth.current += (scrollState.progress - smooth.current) * (1 - Math.exp(-SCROLL_DAMPING * dt));
    const y = -smooth.current * (SECTION_COUNT - 1) * GAP;
    camera.position.set(scrollState.pointerX * 0.7, y + scrollState.pointerY * 0.35, CAMERA_Z);
    camera.lookAt(0, y, 0);

    sampleWater(smooth.current, tmp.current);
    if (scene.background instanceof Color) scene.background.copy(tmp.current);
    if (scene.fog instanceof FogExp2) scene.fog.color.copy(tmp.current);

    if (!ready.current) {
      ready.current = true;
      onReady();
    }
  });
  return null;
}

/** Places a scene at its section depth, beside the text on wide screens and above it on narrow ones. */
function Slot({ index, children }: { index: number; children: ReactNode }) {
  const narrow = useThree((s) => s.size.width < s.size.height || s.size.width < 768);
  // World-space width visible at the scene's depth; keeps scenes clear of the text column.
  const worldWidth = useThree((s) => s.viewport.width);
  const side = index % 2 === 0 ? 1 : -1;
  const scale = narrow ? 0.62 : Math.min(Math.max(worldWidth / 14, 0.6), 1);
  return (
    <group
      position={[narrow ? 0 : side * worldWidth * 0.27, -index * GAP + (narrow ? 2.2 : 0), 0]}
      scale={scale}
    >
      {children}
    </group>
  );
}

function World() {
  const mobile = useThree((s) => s.size.width < 768);
  return (
    <>
      <ambientLight intensity={0.9} color="#bfe9f2" />
      <hemisphereLight args={["#d8f6ff", "#0a3a52", 1.1]} />
      <directionalLight position={[3, 10, 6]} intensity={2.2} color="#e9fbff" />
      <Environment resolution={64}>
        <Lightformer intensity={2.5} color="#cdf3ff" position={[0, 6, 0]} rotation-x={Math.PI / 2} scale={[12, 12, 1]} />
        <Lightformer intensity={0.8} color="#5fb6c9" position={[-6, 0, 2]} rotation-y={Math.PI / 2} scale={[14, 4, 1]} />
        <Lightformer intensity={0.6} color="#ff9a6b" position={[6, -1, 2]} rotation-y={-Math.PI / 2} scale={[10, 3, 1]} />
      </Environment>

      <MarineSnow count={mobile ? 500 : 1400} height={(SECTION_COUNT - 1) * GAP + 16} />

      <Slot index={0}>
        <SunGlow />
        <Whale />
      </Slot>
      <Slot index={1}>
        <Reef />
      </Slot>
      <Slot index={2}>
        <FishSchool count={mobile ? 60 : 150} />
      </Slot>
      <Slot index={3}>
        <Shipwreck />
      </Slot>
      <Slot index={4}>
        <JellyBloom />
      </Slot>
      <Slot index={5}>
        <SunGlow />
        <Bubbles count={mobile ? 50 : 110} />
      </Slot>
    </>
  );
}

export default function OceanCanvas() {
  const [ready, setReady] = useState(false);
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0"
      aria-hidden="true"
      data-scene-ready={ready ? "" : undefined}
    >
      <Canvas dpr={[1, 1.75]} camera={{ fov: 45, near: 0.1, far: 80, position: [0, 0, CAMERA_Z] }}>
        <color attach="background" args={["#1f8aa6"]} />
        <fogExp2 attach="fog" args={["#1f8aa6", 0.045]} />
        <Rig onReady={() => setReady(true)} />
        <World />
      </Canvas>
    </div>
  );
}
