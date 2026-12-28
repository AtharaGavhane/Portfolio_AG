import React, { Component, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Html, OrbitControls, RoundedBox, ContactShadows } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import * as THREE from 'three';
import {
  Monitor,
  BookOpen,
  Award,
  FileCheck2,
  Phone,
  Building2,
  RotateCcw,
  ExternalLink,
  X,
  Eye,
} from 'lucide-react';
import { RESEARCH_AND_COPYRIGHT, PROFILE } from '../data/portfolio';
import { checkAssetExists } from '../utils/assetProbe';

// Camera presets when clicking office objects
const CAMERA_PRESETS = {
  overview: { pos: [5.4, 3.6, 6.2], target: [0, 1.35, -0.3] },
  desk: { pos: [0.4, 2.05, 2.55], target: [0, 1.15, -0.85] },
  bookshelf: { pos: [-1.1, 2.25, 2.4], target: [-3.4, 1.65, -1.6] },
  paper: { pos: [-0.85, 2.35, 1.6], target: [-0.85, 2.35, -2.85] },
  copyright: { pos: [1.05, 2.35, 1.6], target: [1.05, 2.35, -2.85] },
  phone: { pos: [1.95, 1.75, 1.3], target: [1.55, 0.92, -0.55] },
  window: { pos: [2.2, 2.2, 1.2], target: [4.2, 2.0, -0.6] },
};

// Error boundary so if WebGL fails we render a sleek 2D interactive studio fallback
class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

// Helper to draw crisp canvas textures for wall frames and monitors
function useCanvasTexture(drawFn, deps = []) {
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 384;
    const ctx = canvas.getContext('2d');
    drawFn(ctx, 512, 384);
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return tex;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  useEffect(() => () => texture.dispose(), [texture]);
  return texture;
}

// Monitor screen texture
function MonitorScreen({ position, rotation = [0, 0, 0], accent, mode = 'code' }) {
  const tex = useCanvasTexture(
    (ctx, w, h) => {
      ctx.fillStyle = '#070B19';
      ctx.fillRect(0, 0, w, h);
      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, `${accent}33`);
      grad.addColorStop(1, '#05060C');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Top bar dots
      ['#FF5F56', '#FFBD2E', '#27C93F'].forEach((c, i) => {
        ctx.fillStyle = c;
        ctx.beginPath();
        ctx.arc(24 + i * 20, 22, 5, 0, Math.PI * 2);
        ctx.fill();
      });

      if (mode === 'code') {
        const widths = [210, 310, 180, 260, 140, 290, 220, 330, 190];
        widths.forEach((lw, i) => {
          ctx.fillStyle = i % 3 === 0 ? accent : i % 2 === 0 ? '#7C5CFF' : '#A6B8E8';
          ctx.globalAlpha = 0.8;
          ctx.fillRect(36, 62 + i * 32, lw, 11);
        });
        ctx.globalAlpha = 1;
        ctx.fillStyle = '#22D3EE';
        ctx.font = 'bold 20px monospace';
        ctx.fillText('FaceNet · 84% Top-1', 36, 355);
      } else {
        // Dashboard chart bars
        [110, 175, 130, 220, 195, 250, 210].forEach((bh, i) => {
          const barGrad = ctx.createLinearGradient(0, 310 - bh, 0, 310);
          barGrad.addColorStop(0, '#22D3EE');
          barGrad.addColorStop(1, accent);
          ctx.fillStyle = barGrad;
          ctx.fillRect(46 + i * 62, 310 - bh, 38, bh);
        });
        ctx.fillStyle = '#F5F7FF';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('LogiX · <100ms Sync', 46, 355);
      }
    },
    [accent, mode]
  );

  return (
    <group position={position} rotation={rotation}>
      {/* Stand */}
      <mesh position={[0, -0.34, -0.02]} castShadow>
        <boxGeometry args={[0.07, 0.28, 0.07]} />
        <meshStandardMaterial color="#181F38" metalness={0.65} roughness={0.3} />
      </mesh>
      <mesh position={[0, -0.47, 0.03]} castShadow>
        <boxGeometry args={[0.38, 0.03, 0.22]} />
        <meshStandardMaterial color="#11172B" metalness={0.6} roughness={0.35} />
      </mesh>
      {/* Frame */}
      <RoundedBox args={[1.18, 0.68, 0.05]} radius={0.02} castShadow>
        <meshStandardMaterial color="#0C1124" metalness={0.5} roughness={0.35} />
      </RoundedBox>
      {/* Glowing screen */}
      <mesh position={[0, 0, 0.028]}>
        <planeGeometry args={[1.1, 0.6]} />
        <meshStandardMaterial
          map={tex}
          emissive={accent}
          emissiveIntensity={0.35}
          emissiveMap={tex}
          roughness={0.2}
        />
      </mesh>
    </group>
  );
}

// Clickable wall frame that flies forward toward the camera when focused
// Shows real image texture when available (paper.png / copyright.png), otherwise clean canvas plaque
function CertificateFrame({
  basePos,
  focused,
  onClick,
  accent,
  title,
  subtitle,
  badge,
  footer,
  imageUrl,
}) {
  const groupRef = useRef();
  const [hovered, setHovered] = useState(false);
  const [loadedTex, setLoadedTex] = useState(null);

  useEffect(() => {
    if (!imageUrl) {
      setLoadedTex(null);
      return;
    }
    let active = true;
    let texInstance = null;
    const loader = new THREE.TextureLoader();
    loader.load(
      imageUrl,
      (t) => {
        if (!active) {
          t.dispose();
          return;
        }
        t.colorSpace = THREE.SRGBColorSpace;
        texInstance = t;
        setLoadedTex(t);
      },
      undefined,
      () => {
        if (active) setLoadedTex(null);
      }
    );
    return () => {
      active = false;
      if (texInstance) texInstance.dispose();
    };
  }, [imageUrl]);

  const fallbackTex = useCanvasTexture(
    (ctx, w, h) => {
      // Dark luxury certificate canvas
      const bg = ctx.createLinearGradient(0, 0, w, h);
      bg.addColorStop(0, '#0E1530');
      bg.addColorStop(1, '#070B1A');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      ctx.strokeStyle = accent;
      ctx.lineWidth = 8;
      ctx.strokeRect(20, 20, w - 40, h - 40);

      ctx.strokeStyle = 'rgba(255,255,255,0.22)';
      ctx.lineWidth = 2;
      ctx.strokeRect(36, 36, w - 72, h - 72);

      // Badge pill
      ctx.fillStyle = accent;
      ctx.fillRect(58, 62, 230, 34);
      ctx.fillStyle = '#05060C';
      ctx.font = 'bold 17px sans-serif';
      ctx.fillText(badge.toUpperCase(), 74, 85);

      // Title lines
      ctx.fillStyle = '#F5F7FF';
      ctx.font = 'bold 28px sans-serif';
      const words = title.split(' ');
      let line = '';
      let y = 148;
      words.forEach((word) => {
        const test = line + word + ' ';
        if (ctx.measureText(test).width > 395 && line) {
          ctx.fillText(line.trim(), 58, y);
          line = word + ' ';
          y += 38;
        } else {
          line = test;
        }
      });
      if (line) ctx.fillText(line.trim(), 58, y);

      ctx.fillStyle = '#A6B8E8';
      ctx.font = '18px sans-serif';
      ctx.fillText(subtitle, 58, 285);

      ctx.fillStyle = accent;
      ctx.font = 'bold 19px monospace';
      ctx.fillText(footer, 58, 326);
    },
    [accent, title, subtitle, badge, footer]
  );

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const targetZ = focused ? basePos[2] + 2.35 : hovered ? basePos[2] + 0.14 : basePos[2];
    const targetScale = focused ? 1.18 : hovered ? 1.04 : 1;
    groupRef.current.position.z = THREE.MathUtils.lerp(groupRef.current.position.z, targetZ, Math.min(1, delta * 5.5));
    const s = THREE.MathUtils.lerp(groupRef.current.scale.x, targetScale, Math.min(1, delta * 6));
    groupRef.current.scale.set(s, s, s);
  });

  return (
    <group
      ref={groupRef}
      position={basePos}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = 'auto';
      }}
    >
      {/* Frame border */}
      <RoundedBox args={[1.45, 1.1, 0.08]} radius={0.02} castShadow>
        <meshStandardMaterial
          color={hovered || focused ? '#243058' : '#151C36'}
          emissive={accent}
          emissiveIntensity={focused ? 0.45 : hovered ? 0.25 : 0.06}
          metalness={0.55}
          roughness={0.3}
        />
      </RoundedBox>
      {/* Certificate face — preserve full aspect ratio without cropping */}
      {(() => {
        let planeW = 1.32;
        let planeH = 0.96;
        if (loadedTex?.image?.width && loadedTex?.image?.height) {
          const imgRatio = loadedTex.image.width / loadedTex.image.height;
          const frameRatio = 1.32 / 0.96;
          if (imgRatio > frameRatio) {
            planeW = 1.32;
            planeH = 1.32 / imgRatio;
          } else {
            planeH = 0.96;
            planeW = 0.96 * imgRatio;
          }
        }
        return (
          <>
            <mesh position={[0, 0, 0.041]}>
              <planeGeometry args={[1.34, 0.98]} />
              <meshStandardMaterial color="#070B19" roughness={0.5} />
            </mesh>
            <mesh position={[0, 0, 0.046]}>
              <planeGeometry args={[planeW, planeH]} />
              <meshStandardMaterial
                map={loadedTex || fallbackTex}
                roughness={0.3}
                emissive="#ffffff"
                emissiveIntensity={loadedTex ? 0.08 : 0.05}
              />
            </mesh>
          </>
        );
      })()}
    </group>
  );
}

// Animated floating data particles inside the 3D office
function AmbientParticles({ color }) {
  const ref = useRef();
  const positions = useMemo(() => {
    const arr = new Float32Array(70 * 3);
    for (let i = 0; i < 70; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 9;
      arr[i * 3 + 1] = Math.random() * 4.2 + 0.3;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 6;
    }
    return arr;
  }, []);

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.elapsedTime * 0.03;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.045} color={color} transparent opacity={0.65} sizeAttenuation />
    </points>
  );
}

// Smooth camera controller
function CameraRig({ focusKey, controlsRef }) {
  const { camera } = useThree();
  const targetPos = useRef(new THREE.Vector3(...CAMERA_PRESETS.overview.pos));
  const targetLook = useRef(new THREE.Vector3(...CAMERA_PRESETS.overview.target));
  const animating = useRef(false);

  useEffect(() => {
    const preset = CAMERA_PRESETS[focusKey] || CAMERA_PRESETS.overview;
    targetPos.current.set(...preset.pos);
    targetLook.current.set(...preset.target);
    animating.current = true;
  }, [focusKey]);

  useFrame((_, delta) => {
    if (!animating.current || !controlsRef.current) return;
    const step = Math.min(1, delta * 3.8);
    camera.position.lerp(targetPos.current, step);
    controlsRef.current.target.lerp(targetLook.current, step);
    controlsRef.current.update();
    if (camera.position.distanceTo(targetPos.current) < 0.03) {
      animating.current = false;
    }
  });

  return null;
}

function OfficeInterior({ theme, focusKey, onSelect }) {
  const controlsRef = useRef();
  const [hoverLabel, setHoverLabel] = useState(null);

  const cityTowers = useMemo(
    () => [
      { z: -2.2, h: 3.4, w: 0.7, d: 0.8 },
      { z: -1.1, h: 4.5, w: 0.85, d: 0.8 },
      { z: 0.05, h: 3.0, w: 0.75, d: 0.7 },
      { z: 1.05, h: 5.0, w: 0.9, d: 0.85 },
      { z: 2.15, h: 3.6, w: 0.72, d: 0.75 },
    ],
    []
  );

  const bookColors = [
    theme.primary,
    theme.secondary,
    theme.tertiary,
    '#3B82F6',
    '#8B5CF6',
    '#06B6D4',
    '#6366F1',
  ];

  return (
    <>
      <color attach="background" args={['#060916']} />
      <fog attach="fog" args={['#060916', 9, 21]} />

      {/* Lighting */}
      <ambientLight intensity={0.48} color="#C7D6FF" />
      <directionalLight
        position={[5, 8, 5]}
        intensity={1.25}
        color="#E6EEFF"
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <pointLight position={[0, 3.2, -1.2]} intensity={2.4} color={theme.primary} distance={9} />
      <pointLight position={[-3.2, 2.2, -1.4]} intensity={1.8} color={theme.secondary} distance={6} />
      <pointLight position={[3.8, 2.4, -0.2]} intensity={2.2} color={theme.tertiary} distance={7} />

      <AmbientParticles color={theme.tertiary} />

      {/* Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[12, 10]} />
        <meshStandardMaterial color="#0A0E1E" roughness={0.62} metalness={0.2} />
      </mesh>
      {/* Subtle studio rug under desk */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0.2, 0.01, -0.4]} receiveShadow>
        <planeGeometry args={[5.2, 3.3]} />
        <meshStandardMaterial color="#111834" roughness={0.85} />
      </mesh>
      {/* Glowing floor edge strip */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0.2, 0.015, 1.25]}>
        <planeGeometry args={[5.2, 0.04]} />
        <meshStandardMaterial color={theme.tertiary} emissive={theme.tertiary} emissiveIntensity={1.6} />
      </mesh>

      {/* Back Wall */}
      <mesh position={[0, 2.1, -3]} receiveShadow>
        <boxGeometry args={[10.5, 4.2, 0.16]} />
        <meshStandardMaterial color="#0D1226" roughness={0.78} />
      </mesh>
      {/* LED Accent Bar on back wall */}
      <mesh position={[0, 3.55, -2.9]}>
        <boxGeometry args={[7.4, 0.045, 0.045]} />
        <meshStandardMaterial color={theme.primary} emissive={theme.primary} emissiveIntensity={1.8} />
      </mesh>

      {/* Left Wall */}
      <mesh position={[-4.5, 2.1, 0]} receiveShadow>
        <boxGeometry args={[0.16, 4.2, 7.2]} />
        <meshStandardMaterial color="#0C1124" roughness={0.8} />
      </mesh>

      {/* Right Window Frame + City Skyline View */}
      <group
        position={[4.4, 2.1, -0.2]}
        onClick={(e) => {
          e.stopPropagation();
          onSelect('window');
        }}
        onPointerOver={() => {
          setHoverLabel('City Skyline Window');
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          setHoverLabel(null);
          document.body.style.cursor = 'auto';
        }}
      >
        {/* Window backing glow */}
        <mesh position={[0.15, 0, 0]} rotation={[0, -Math.PI / 2, 0]}>
          <planeGeometry args={[5.8, 3.2]} />
          <meshBasicMaterial color="#0B1538" />
        </mesh>
        {/* City skyline silhouettes outside window */}
        {cityTowers.map((tower, idx) => (
          <group key={idx} position={[1.4 + (idx % 2) * 0.55, -1.6 + tower.h / 2, tower.z]}>
            <mesh>
              <boxGeometry args={[tower.d, tower.h, tower.w]} />
              <meshStandardMaterial color="#0A1128" roughness={0.5} metalness={0.4} />
            </mesh>
            {/* Lit window strips */}
            {[0.4, 0.9, 1.4, -0.4].map((wy, wi) =>
              Math.abs(wy) < tower.h / 2 - 0.25 ? (
                <mesh key={wi} position={[-tower.d / 2 - 0.01, wy, 0]}>
                  <boxGeometry args={[0.02, 0.08, tower.w * 0.65]} />
                  <meshStandardMaterial
                    color={wi % 2 === 0 ? theme.tertiary : theme.secondary}
                    emissive={wi % 2 === 0 ? theme.tertiary : theme.secondary}
                    emissiveIntensity={1.4}
                  />
                </mesh>
              ) : null
            )}
          </group>
        ))}
        {/* Mullions */}
        {[-2.85, 0, 2.85].map((mz, i) => (
          <mesh key={i} position={[0, 0, mz]}>
            <boxGeometry args={[0.12, 3.3, 0.1]} />
            <meshStandardMaterial color="#18203B" metalness={0.6} roughness={0.35} />
          </mesh>
        ))}
        <mesh position={[0, 1.65, 0]}>
          <boxGeometry args={[0.14, 0.12, 5.9]} />
          <meshStandardMaterial color="#18203B" metalness={0.6} roughness={0.35} />
        </mesh>
        <mesh position={[0, -1.65, 0]}>
          <boxGeometry args={[0.14, 0.12, 5.9]} />
          <meshStandardMaterial color="#18203B" metalness={0.6} roughness={0.35} />
        </mesh>
      </group>

      {/* Wall Frames — Research Paper & Indian Copyright Certificate */}
      <CertificateFrame
        basePos={[-0.95, 2.38, -2.87]}
        focused={focusKey === 'paper'}
        onClick={() => onSelect('paper')}
        accent={theme.tertiary}
        badge="IEEE PUNECON"
        title="AI Lost & Found System: A Review"
        subtitle="2025 IEEE Pune Section Conference"
        footer="IEEE Xplore · 11378635"
        imageUrl={RESEARCH_AND_COPYRIGHT.paper.image}
      />
      <CertificateFrame
        basePos={[1.05, 2.38, -2.87]}
        focused={focusKey === 'copyright'}
        onClick={() => onSelect('copyright')}
        accent={theme.secondary}
        badge="Govt. of India"
        title="Copyright Registered Certificate"
        subtitle="AI Lost & Found · Co-author"
        footer="NO. LD-20260190260"
        imageUrl={RESEARCH_AND_COPYRIGHT.copyright.image}
      />

      {/* Interactive Desk & Dual Monitors */}
      <group
        position={[0, 0, -0.9]}
        onClick={(e) => {
          e.stopPropagation();
          onSelect('desk');
        }}
        onPointerOver={() => {
          setHoverLabel('Desk & Dual Monitors → Projects');
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          setHoverLabel(null);
          document.body.style.cursor = 'auto';
        }}
      >
        {/* Tabletop */}
        <RoundedBox args={[3.5, 0.1, 1.35]} position={[0, 0.88, 0]} radius={0.025} castShadow receiveShadow>
          <meshStandardMaterial color="#161E3A" roughness={0.35} metalness={0.35} />
        </RoundedBox>
        {/* Front neon desk edge */}
        <mesh position={[0, 0.88, 0.68]}>
          <boxGeometry args={[3.2, 0.025, 0.02]} />
          <meshStandardMaterial color={theme.primary} emissive={theme.primary} emissiveIntensity={1.6} />
        </mesh>
        {/* Legs */}
        {[
          [-1.55, 0.43, -0.5],
          [1.55, 0.43, -0.5],
          [-1.55, 0.43, 0.5],
          [1.55, 0.43, 0.5],
        ].map((lp, i) => (
          <mesh key={i} position={lp} castShadow>
            <boxGeometry args={[0.09, 0.86, 0.09]} />
            <meshStandardMaterial color="#0D1226" metalness={0.7} roughness={0.35} />
          </mesh>
        ))}

        {/* Dual Monitors */}
        <MonitorScreen position={[-0.64, 1.42, -0.18]} rotation={[0, 0.14, 0]} accent={theme.primary} mode="code" />
        <MonitorScreen position={[0.64, 1.42, -0.18]} rotation={[0, -0.14, 0]} accent={theme.secondary} mode="chart" />

        {/* Sleek Keyboard */}
        <RoundedBox args={[0.92, 0.03, 0.3]} position={[0, 0.945, 0.28]} radius={0.01} castShadow>
          <meshStandardMaterial color="#1E2747" emissive={theme.primary} emissiveIntensity={0.18} roughness={0.4} />
        </RoundedBox>
        {/* Mouse */}
        <RoundedBox args={[0.14, 0.03, 0.2]} position={[0.68, 0.945, 0.28]} radius={0.015}>
          <meshStandardMaterial color="#1E2747" roughness={0.35} />
        </RoundedBox>
      </group>

      {/* Interactive Desk Phone (Contact) */}
      <group
        position={[1.42, 0.96, -0.58]}
        rotation={[0, -0.4, 0]}
        onClick={(e) => {
          e.stopPropagation();
          onSelect('phone');
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHoverLabel('Desk Phone → Contact');
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          setHoverLabel(null);
          document.body.style.cursor = 'auto';
        }}
      >
        <Float speed={2} rotationIntensity={0.04} floatIntensity={0.03}>
          <RoundedBox args={[0.22, 0.04, 0.38]} radius={0.015} castShadow>
            <meshStandardMaterial color="#141C38" metalness={0.7} roughness={0.25} />
          </RoundedBox>
          <mesh position={[0, 0.023, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[0.18, 0.32]} />
            <meshStandardMaterial color={theme.tertiary} emissive={theme.tertiary} emissiveIntensity={0.9} />
          </mesh>
        </Float>
      </group>

      {/* Stylish Office Chair */}
      <group position={[0, 0, 0.25]}>
        <mesh position={[0, 0.5, 0]} castShadow>
          <boxGeometry args={[0.68, 0.08, 0.65]} />
          <meshStandardMaterial color="#141B34" roughness={0.75} />
        </mesh>
        <mesh position={[0, 0.92, 0.3]} rotation={[-0.1, 0, 0]} castShadow>
          <boxGeometry args={[0.62, 0.78, 0.08]} />
          <meshStandardMaterial color="#161E3A" roughness={0.75} />
        </mesh>
        <mesh position={[0, 0.26, 0]}>
          <cylinderGeometry args={[0.04, 0.04, 0.45, 16]} />
          <meshStandardMaterial color="#2A3459" metalness={0.8} roughness={0.25} />
        </mesh>
      </group>

      {/* Interactive Bookshelf (Skills) */}
      <group
        position={[-3.45, 0, -1.65]}
        rotation={[0, 0.38, 0]}
        onClick={(e) => {
          e.stopPropagation();
          onSelect('bookshelf');
        }}
        onPointerOver={() => {
          setHoverLabel('Skills Bookshelf');
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          setHoverLabel(null);
          document.body.style.cursor = 'auto';
        }}
      >
        <RoundedBox args={[1.65, 2.7, 0.55]} position={[0, 1.35, 0]} radius={0.03} castShadow receiveShadow>
          <meshStandardMaterial color="#0E1428" roughness={0.65} />
        </RoundedBox>
        {[0.5, 1.05, 1.6, 2.15].map((sy, si) => (
          <group key={si} position={[0, sy, 0.08]}>
            <mesh position={[0, -0.14, 0]}>
              <boxGeometry args={[1.52, 0.04, 0.48]} />
              <meshStandardMaterial color="#1B2444" />
            </mesh>
            {[...Array(7)].map((_, bi) => {
              const bh = 0.26 + ((si * 3 + bi) % 3) * 0.055;
              const col = bookColors[(si + bi) % bookColors.length];
              return (
                <mesh key={bi} position={[-0.58 + bi * 0.19, bh / 2 - 0.12, 0.08]} castShadow>
                  <boxGeometry args={[0.13, bh, 0.26]} />
                  <meshStandardMaterial color={col} emissive={col} emissiveIntensity={0.25} roughness={0.45} />
                </mesh>
              );
            })}
          </group>
        ))}
      </group>

      {hoverLabel && (
        <Html position={[0, 3.25, -0.5]} center distanceFactor={9}>
          <div className="pointer-events-none whitespace-nowrap rounded-full border border-white/20 bg-[#05060C]/90 px-3.5 py-1.5 font-mono text-[11px] font-semibold text-white shadow-xl backdrop-blur-md">
            {hoverLabel}
          </div>
        </Html>
      )}

      <ContactShadows position={[0, 0.02, 0]} opacity={0.48} scale={12} blur={2.4} far={5} />

      <OrbitControls
        ref={controlsRef}
        enablePan={false}
        enableDamping
        dampingFactor={0.07}
        minDistance={2.2}
        maxDistance={9.5}
        maxPolarAngle={Math.PI / 2 - 0.06}
        minPolarAngle={0.28}
        target={CAMERA_PRESETS.overview.target}
      />

      <CameraRig focusKey={focusKey} controlsRef={controlsRef} />

      <EffectComposer multisampling={0}>
        <Bloom mipmapBlur luminanceThreshold={0.95} intensity={0.48} />
      </EffectComposer>
    </>
  );
}

// Graceful 2D fallback if WebGL isn't available or reduced motion is enabled
function StudioFallback2D({ onSelect }) {
  const items = [
    { key: 'desk', label: 'Dual Monitors', sub: 'Featured Projects', icon: Monitor },
    { key: 'bookshelf', label: 'Bookshelf', sub: 'Skills & Stack', icon: BookOpen },
    { key: 'paper', label: 'IEEE Wall Frame', sub: 'PUNECON Paper', icon: Award },
    { key: 'copyright', label: 'Copyright Frame', sub: 'LD-20260190260', icon: FileCheck2 },
    { key: 'phone', label: 'Desk Phone', sub: 'Contact', icon: Phone },
    { key: 'window', label: 'City Window', sub: PROFILE.location, icon: Building2 },
  ];
  return (
    <div className="grid h-full w-full grid-cols-2 sm:grid-cols-3 gap-4 p-6 bg-grid-subtle">
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <button
            key={item.key}
            type="button"
            onClick={() => onSelect(item.key)}
            className="glass-panel flex flex-col items-start justify-between rounded-2xl p-5 text-left transition-all hover:accent-border-glow hover:-translate-y-1"
          >
            <Icon className="h-6 w-6 text-[var(--accent-3)]" />
            <div className="mt-4">
              <p className="font-display text-sm font-bold text-white">{item.label}</p>
              <p className="text-xs text-[#9AA8CC]">{item.sub}</p>
            </div>
          </button>
        );
      })}
    </div>
  );
}

export default function OfficeScene3D({ theme, onOpenCertificate, onOpenPaper }) {
  const [focusKey, setFocusKey] = useState('overview');
  const [webglOk, setWebglOk] = useState(true);
  const [paperExists, setPaperExists] = useState(false);

  useEffect(() => {
    try {
      const c = document.createElement('canvas');
      const gl = c.getContext('webgl') || c.getContext('experimental-webgl');
      if (!gl) setWebglOk(false);
    } catch {
      setWebglOk(false);
    }
    let active = true;
    checkAssetExists(RESEARCH_AND_COPYRIGHT.paper.image).then((ok) => {
      if (active) setPaperExists(ok);
    });
    return () => {
      active = false;
    };
  }, []);

  const handleSelect = (key) => {
    setFocusKey(key);
  };

  const quickJump = [
    { key: 'overview', label: 'Overview', icon: RotateCcw },
    { key: 'desk', label: 'Projects Desk', icon: Monitor },
    { key: 'bookshelf', label: 'Skills Shelf', icon: BookOpen },
    { key: 'paper', label: 'IEEE Paper', icon: Award },
    { key: 'copyright', label: 'Copyright', icon: FileCheck2 },
    { key: 'phone', label: 'Contact', icon: Phone },
    { key: 'window', label: 'City View', icon: Building2 },
  ];

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="office" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent-3)]">
              // Interactive 3D Workspace
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
              Step Inside My <span className="gradient-text">Studio</span>
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[#B4BED8]">
              Click any object in the 3D office — desk monitors, bookshelf, wall frames, desk phone, or window — to fly the camera there. Wall certificates fly forward right toward you.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {quickJump.map((item) => {
              const Icon = item.icon;
              const active = focusKey === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => handleSelect(item.key)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-all ${
                    active
                      ? 'border-[var(--accent-3)]/70 bg-[var(--accent-1)]/25 text-white shadow-[0_0_20px_-6px_var(--glow-1)]'
                      : 'border-white/10 bg-[#0B1020]/80 text-[#B4BED8] hover:border-white/25 hover:text-white'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3D Canvas Container */}
        <div className="relative h-[430px] sm:h-[520px] lg:h-[580px] w-full overflow-hidden rounded-[28px] border border-white/15 bg-[#060916] shadow-[0_30px_80px_-24px_rgba(0,0,0,0.9)]">
          <WebGLErrorBoundary fallback={<StudioFallback2D onSelect={handleSelect} />}>
            {webglOk ? (
              <Suspense
                fallback={
                  <div className="flex h-full w-full items-center justify-center bg-[#060916]">
                    <div className="flex flex-col items-center gap-3">
                      <div className="h-9 w-9 animate-spin rounded-full border-2 border-white/15 border-t-[var(--accent-3)]" />
                      <p className="font-mono text-xs text-[#9AA8CC]">Loading 3D Office...</p>
                    </div>
                  </div>
                }
              >
                <Canvas
                  shadows
                  dpr={[1, 1.75]}
                  camera={{ position: CAMERA_PRESETS.overview.pos, fov: 44 }}
                  gl={{ antialias: true, powerPreference: 'high-performance' }}
                >
                  <OfficeInterior theme={theme} focusKey={focusKey} onSelect={handleSelect} />
                </Canvas>
              </Suspense>
            ) : (
              <StudioFallback2D onSelect={handleSelect} />
            )}
          </WebGLErrorBoundary>

          {/* Interactive Context Action Overlay when an object is focused */}
          {focusKey !== 'overview' && (
            <div className="absolute bottom-5 left-5 right-5 sm:right-auto sm:max-w-sm glass-panel rounded-2xl p-4 shadow-2xl border border-white/20">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--accent-3)]">
                    Focused Object
                  </p>
                  <h3 className="mt-0.5 font-display text-base font-bold text-white">
                    {focusKey === 'desk' && 'Engineering Desk & Dual Monitors'}
                    {focusKey === 'bookshelf' && 'Skills & Core CS Bookshelf'}
                    {focusKey === 'paper' && 'IEEE PUNECON Research Paper'}
                    {focusKey === 'copyright' && 'Govt. of India Copyright'}
                    {focusKey === 'phone' && 'Direct Contact Line'}
                    {focusKey === 'window' && PROFILE.location}
                  </h3>
                </div>
                <button
                  type="button"
                  aria-label="Reset camera"
                  onClick={() => setFocusKey('overview')}
                  className="rounded-lg p-1.5 text-[#9AA8CC] hover:bg-white/10 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <p className="mt-2 text-xs leading-relaxed text-[#C4CDE6]">
                {focusKey === 'desk' &&
                  'Where biometric AI search, high-concurrency engines, and multi-agent frameworks come to life.'}
                {focusKey === 'bookshelf' &&
                  'Java, Python, JavaScript, Spring Boot, Flask, React.js, LangGraph, MySQL, and Core CS fundamentals.'}
                {focusKey === 'paper' && RESEARCH_AND_COPYRIGHT.paper.venue}
                {focusKey === 'copyright' &&
                  `Certificate No. ${RESEARCH_AND_COPYRIGHT.copyright.certNumber} · Registered ${RESEARCH_AND_COPYRIGHT.copyright.registeredDate}`}
                {focusKey === 'phone' && `Email: ${PROFILE.email} (no phone number shown publicly).`}
                {focusKey === 'window' && 'Building resilient AI & full-stack systems for teams worldwide.'}
              </p>

              <div className="mt-3 flex flex-wrap gap-2">
                {focusKey === 'desk' && (
                  <button
                    type="button"
                    onClick={() => scrollTo('projects')}
                    className="rounded-full bg-[var(--accent-1)] px-3.5 py-1.5 text-xs font-semibold text-white hover:brightness-110"
                  >
                    Jump to Projects
                  </button>
                )}
                {focusKey === 'bookshelf' && (
                  <button
                    type="button"
                    onClick={() => scrollTo('skills')}
                    className="rounded-full bg-[var(--accent-2)] px-3.5 py-1.5 text-xs font-semibold text-white hover:brightness-110"
                  >
                    View Skills Matrix
                  </button>
                )}
                {focusKey === 'paper' && (
                  <>
                    {paperExists && (
                      <button
                        type="button"
                        onClick={onOpenPaper}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-1)] px-3.5 py-1.5 text-xs font-semibold text-white hover:brightness-110"
                      >
                        <Eye className="h-3 w-3" /> View Paper
                      </button>
                    )}
                    <a
                      href={RESEARCH_AND_COPYRIGHT.paper.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-2)] px-3.5 py-1.5 text-xs font-semibold text-white hover:brightness-110"
                    >
                      Read on IEEE Xplore <ExternalLink className="h-3 w-3" />
                    </a>
                  </>
                )}
                {focusKey === 'copyright' && (
                  <button
                    type="button"
                    onClick={onOpenCertificate}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-2)] px-3.5 py-1.5 text-xs font-semibold text-white hover:brightness-110"
                  >
                    <Eye className="h-3 w-3" /> View Certificate
                  </button>
                )}
                {focusKey === 'phone' && (
                  <button
                    type="button"
                    onClick={() => scrollTo('contact')}
                    className="rounded-full bg-[var(--accent-1)] px-3.5 py-1.5 text-xs font-semibold text-white hover:brightness-110"
                  >
                    Open Contact
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setFocusKey('overview')}
                  className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-[#D5DDF5] hover:bg-white/10"
                >
                  Reset View
                </button>
              </div>
            </div>
          )}

          {/* Subtle drag hint */}
          {focusKey === 'overview' && (
            <div className="pointer-events-none absolute top-4 right-4 hidden sm:flex items-center gap-2 rounded-full border border-white/10 bg-[#05060C]/75 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#B4BED8] backdrop-blur-md">
              Drag to orbit · Click objects to fly
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
