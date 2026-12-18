"use client";

import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from "react";
import type { ThreeEvent } from "@react-three/fiber";
import { useFrame } from "@react-three/fiber";
import {
  BallCollider,
  CuboidCollider,
  RigidBody,
  useRopeJoint,
  useSphericalJoint,
} from "@react-three/rapier";
import type { RapierRigidBody } from "@react-three/rapier";
import * as THREE from "three";
import {
  CARD_CLIP_ANCHOR_Y,
  CARD_DEPTH,
  CARD_HEIGHT,
  CARD_WIDTH,
  IdBadgeCard,
} from "./IdBadgeCard";

const ANCHOR_POS: readonly [number, number, number] = [0, 4.42, 0];
const ROPE_SEG_LEN = 0.74;
const STRAP_SEGMENTS = 28;
const STRAP_HALF_WIDTH = 0.19;

export interface LanyardRigHandle {
  readonly flip: () => void;
  readonly flick: () => void;
}

interface LanyardRigProps {
  readonly isDark: boolean;
  readonly portraitUrl: string | null;
  readonly onDragStateChange: (dragging: boolean) => void;
  readonly onHoverStateChange: (hovering: boolean) => void;
  readonly onFlippedChange?: (flipped: boolean) => void;
}

function createStrapTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    ctx.fillStyle = "#141418";
    ctx.fillRect(0, 0, 256, 1024);

    // Woven herringbone micro-lines
    ctx.strokeStyle = "rgba(255,255,255,0.06)";
    ctx.lineWidth = 2;
    for (let y = 0; y < 1024; y += 10) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(128, y + 6);
      ctx.lineTo(256, y);
      ctx.stroke();
    }

    // Emerald edge stitching
    ctx.fillStyle = "#10B981";
    ctx.fillRect(14, 0, 6, 1024);
    ctx.fillRect(236, 0, 6, 1024);

    // Repeating technical typography along strap
    ctx.save();
    ctx.translate(128, 512);
    ctx.rotate(-Math.PI / 2);
    ctx.fillStyle = "rgba(244, 244, 245, 0.72)";
    ctx.font = '600 34px "Geist Mono", ui-monospace, monospace';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("MYDAVE // MOBILE DEV   •   BONDAVE MONTON", 0, 0);
    ctx.restore();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1, 2.2);
  tex.anisotropy = 4;
  return tex;
}

function wrapAngleRad(angle: number): number {
  let wrapped = angle;
  while (wrapped > Math.PI) wrapped -= Math.PI * 2;
  while (wrapped < -Math.PI) wrapped += Math.PI * 2;
  return wrapped;
}

export const LanyardRig = forwardRef<LanyardRigHandle, LanyardRigProps>(
  function LanyardRig(
    {
      isDark,
      portraitUrl,
      onDragStateChange,
      onHoverStateChange,
      onFlippedChange,
    },
    ref
  ) {
    const anchorRef = useRef<RapierRigidBody>(null!);
    const j1Ref = useRef<RapierRigidBody>(null!);
    const j2Ref = useRef<RapierRigidBody>(null!);
    const j3Ref = useRef<RapierRigidBody>(null!);
    const cardRef = useRef<RapierRigidBody>(null!);

    const [isDragging, setIsDragging] = useState(false);
    const isHoveredRef = useRef(false);
    const targetFlipYRef = useRef(0);
    const initializedImpulseRef = useRef(false);
    const pendingReleaseVelRef = useRef<{
      vx: number;
      vy: number;
      spinY: number;
    } | null>(null);

    // Pre-allocated scratch objects for zero GC inside useFrame
    const curvePointsRef = useRef<THREE.Vector3[]>([
      new THREE.Vector3(ANCHOR_POS[0], ANCHOR_POS[1], ANCHOR_POS[2]),
      new THREE.Vector3(0, ANCHOR_POS[1] - ROPE_SEG_LEN, 0),
      new THREE.Vector3(0, ANCHOR_POS[1] - ROPE_SEG_LEN * 2, 0),
      new THREE.Vector3(0, ANCHOR_POS[1] - ROPE_SEG_LEN * 3, 0),
      new THREE.Vector3(0, ANCHOR_POS[1] - ROPE_SEG_LEN * 3, 0),
    ]);
    const curveRef = useRef(
      new THREE.CatmullRomCurve3(
        curvePointsRef.current,
        false,
        "centripetal"
      )
    );
    const tmpPointRef = useRef(new THREE.Vector3());
    const tmpTangentRef = useRef(new THREE.Vector3());
    const tmpSideRef = useRef(new THREE.Vector3());
    const forwardZRef = useRef(new THREE.Vector3(0, 0, 1));
    const tmpCardPosRef = useRef(new THREE.Vector3());
    const tmpCardQuatRef = useRef(new THREE.Quaternion());
    const tmpClipLocalRef = useRef(new THREE.Vector3(0, CARD_CLIP_ANCHOR_Y, 0));
    const tmpEulerRef = useRef(new THREE.Euler(0, 0, 0, "YXZ"));
    const tmpDragIntersectRef = useRef(new THREE.Vector3());
    const tmpDragTargetRef = useRef(new THREE.Vector3());
    const tmpDragDeltaRef = useRef(new THREE.Vector3());
    const dragPlaneRef = useRef(
      new THREE.Plane(new THREE.Vector3(0, 0, 1), 0)
    );
    const dragOffsetRef = useRef(new THREE.Vector3());
    const lastDragPosRef = useRef(new THREE.Vector3());
    const dragVelocityRef = useRef(new THREE.Vector3());
    const tmpDragEulerRef = useRef(new THREE.Euler(0, 0, 0, "YXZ"));
    const tmpDragQuatRef = useRef(new THREE.Quaternion());
    const flickDirRef = useRef(1);

    // Rapier Rope + Spherical Joint Chain
    useRopeJoint(anchorRef, j1Ref, [[0, 0, 0], [0, 0, 0], ROPE_SEG_LEN]);
    useRopeJoint(j1Ref, j2Ref, [[0, 0, 0], [0, 0, 0], ROPE_SEG_LEN]);
    useRopeJoint(j2Ref, j3Ref, [[0, 0, 0], [0, 0, 0], ROPE_SEG_LEN]);
    useSphericalJoint(j3Ref, cardRef, [
      [0, 0, 0],
      [0, CARD_CLIP_ANCHOR_Y, 0],
    ]);

    // Procedural Woven Nylon Strap Ribbon Geometry + Material
    const strapResources = useMemo(() => {
      const geo = new THREE.BufferGeometry();
      const vertCount = (STRAP_SEGMENTS + 1) * 2;
      const positions = new Float32Array(vertCount * 3);
      const uvs = new Float32Array(vertCount * 2);
      const indices: number[] = [];

      for (let i = 0; i <= STRAP_SEGMENTS; i++) {
        const v = i / STRAP_SEGMENTS;
        uvs[i * 4 + 0] = 0;
        uvs[i * 4 + 1] = v;
        uvs[i * 4 + 2] = 1;
        uvs[i * 4 + 3] = v;

        if (i < STRAP_SEGMENTS) {
          const a = i * 2;
          const b = a + 1;
          const c = a + 2;
          const d = a + 3;
          indices.push(a, c, b, b, c, d);
        }
      }

      geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      geo.setAttribute("uv", new THREE.BufferAttribute(uvs, 2));
      geo.setIndex(indices);

      const texture = createStrapTexture();
      const material = new THREE.MeshStandardMaterial({
        map: texture,
        roughness: 0.78,
        metalness: 0.08,
        side: THREE.DoubleSide,
      });

      return { geo, material, texture };
    }, []);

    useEffect(() => {
      return () => {
        strapResources.geo.dispose();
        strapResources.material.dispose();
        strapResources.texture.dispose();
      };
    }, [strapResources]);

    useImperativeHandle(
      ref,
      () => ({
        flip: () => {
          const nextFlipped = targetFlipYRef.current === 0;
          targetFlipYRef.current = nextFlipped ? Math.PI : 0;
          onFlippedChange?.(nextFlipped);

          if (cardRef.current) {
            cardRef.current.wakeUp();
            cardRef.current.setAngvel({ x: 0, y: 9.2, z: 0 }, true);
          }
        },
        flick: () => {
          const dir = flickDirRef.current;
          flickDirRef.current = -dir;
          [j1Ref, j2Ref, j3Ref, cardRef].forEach((rb) => rb.current?.wakeUp());
          if (cardRef.current) {
            cardRef.current.applyImpulse(
              { x: dir * 3.8, y: 0.45, z: -0.95 },
              true
            );
            cardRef.current.applyTorqueImpulse(
              { x: 0.35, y: dir * 2.1, z: -dir * 0.25 },
              true
            );
          }
        },
      }),
      [onFlippedChange]
    );

    // Global pointerup / pointercancel / blur listeners prevent stuck drag states
    useEffect(() => {
      if (!isDragging) return;

      const handleRelease = () => {
        const vx = THREE.MathUtils.clamp(dragVelocityRef.current.x, -11, 11);
        const vy = THREE.MathUtils.clamp(dragVelocityRef.current.y, -9, 9);
        const spinY = THREE.MathUtils.clamp(vx * 2.6, -14, 14);

        pendingReleaseVelRef.current = { vx, vy, spinY };
        setIsDragging(false);
        onDragStateChange(false);
      };

      window.addEventListener("pointerup", handleRelease);
      window.addEventListener("pointercancel", handleRelease);
      window.addEventListener("blur", handleRelease);

      return () => {
        window.removeEventListener("pointerup", handleRelease);
        window.removeEventListener("pointercancel", handleRelease);
        window.removeEventListener("blur", handleRelease);
      };
    }, [isDragging, onDragStateChange]);

    const handleBadgePointerDown = (event: ThreeEvent<PointerEvent>) => {
      event.stopPropagation();
      if (!cardRef.current) return;

      const t = cardRef.current.translation();
      tmpCardPosRef.current.set(t.x, t.y, t.z);

      if (event.ray.intersectPlane(dragPlaneRef.current, tmpDragIntersectRef.current)) {
        dragOffsetRef.current
          .copy(tmpCardPosRef.current)
          .sub(tmpDragIntersectRef.current);
      } else {
        dragOffsetRef.current.set(0, 0, 0);
      }

      lastDragPosRef.current.copy(tmpCardPosRef.current);
      dragVelocityRef.current.set(0, 0, 0);
      pendingReleaseVelRef.current = null;

      setIsDragging(true);
      onDragStateChange(true);
    };

    const handleBadgePointerOver = () => {
      isHoveredRef.current = true;
      onHoverStateChange(true);
    };

    const handleBadgePointerOut = () => {
      isHoveredRef.current = false;
      onHoverStateChange(false);
    };

    useFrame((state, delta) => {
      const card = cardRef.current;
      const anchor = anchorRef.current;
      const j1 = j1Ref.current;
      const j2 = j2Ref.current;
      const j3 = j3Ref.current;

      if (!card || !anchor || !j1 || !j2 || !j3) return;

      const dt = Math.min(Math.max(delta, 0.001), 0.032);

      // Gentle entrance impulse so the badge feels physically alive on mount
      if (!initializedImpulseRef.current) {
        initializedImpulseRef.current = true;
        card.wakeUp();
        card.applyImpulse({ x: 1.05, y: 0, z: 0.35 }, true);
        card.applyTorqueImpulse({ x: 0, y: 0.72, z: 0 }, true);
      }

      if (isDragging) {
        state.raycaster.setFromCamera(state.pointer, state.camera);
        if (
          state.raycaster.ray.intersectPlane(
            dragPlaneRef.current,
            tmpDragIntersectRef.current
          )
        ) {
          tmpDragTargetRef.current
            .copy(tmpDragIntersectRef.current)
            .add(dragOffsetRef.current);

          tmpDragTargetRef.current.x = THREE.MathUtils.clamp(
            tmpDragTargetRef.current.x,
            -3.2,
            3.2
          );
          tmpDragTargetRef.current.y = THREE.MathUtils.clamp(
            tmpDragTargetRef.current.y,
            -1.4,
            2.2
          );
          tmpDragTargetRef.current.z = 0.35;

          tmpDragDeltaRef.current
            .copy(tmpDragTargetRef.current)
            .sub(lastDragPosRef.current)
            .divideScalar(dt);

          dragVelocityRef.current.lerp(tmpDragDeltaRef.current, 0.38);
          lastDragPosRef.current.copy(tmpDragTargetRef.current);

          card.setNextKinematicTranslation({
            x: tmpDragTargetRef.current.x,
            y: tmpDragTargetRef.current.y,
            z: tmpDragTargetRef.current.z,
          });

          const dragYaw =
            targetFlipYRef.current +
            THREE.MathUtils.clamp(dragVelocityRef.current.x * 0.045, -0.45, 0.45);
          const dragRoll = THREE.MathUtils.clamp(
            -dragVelocityRef.current.x * 0.035,
            -0.35,
            0.35
          );
          const dragPitch = THREE.MathUtils.clamp(
            dragVelocityRef.current.y * 0.025,
            -0.25,
            0.25
          );
          tmpDragEulerRef.current.set(dragPitch, dragYaw, dragRoll, "YXZ");
          tmpDragQuatRef.current.setFromEuler(tmpDragEulerRef.current);
          card.setNextKinematicRotation({
            x: tmpDragQuatRef.current.x,
            y: tmpDragQuatRef.current.y,
            z: tmpDragQuatRef.current.z,
            w: tmpDragQuatRef.current.w,
          });
        }

        j1.wakeUp();
        j2.wakeUp();
        j3.wakeUp();
      } else {
        // Apply pending release velocity once body switches back to dynamic
        if (pendingReleaseVelRef.current) {
          const { vx, vy, spinY } = pendingReleaseVelRef.current;
          pendingReleaseVelRef.current = null;
          card.wakeUp();
          card.setLinvel({ x: vx, y: vy, z: -0.45 }, true);
          card.setAngvel(
            {
              x: THREE.MathUtils.clamp(-vy * 0.35, -5, 5),
              y: spinY,
              z: THREE.MathUtils.clamp(-vx * 0.25, -4, 4),
            },
            true
          );
        }

        // Gentle magnetic hover parallax & swivel return toward targetFlipY
        const r = card.rotation();
        tmpCardQuatRef.current.set(r.x, r.y, r.z, r.w);
        tmpEulerRef.current.setFromQuaternion(tmpCardQuatRef.current, "YXZ");

        const ang = card.angvel();
        const hoverYaw = isHoveredRef.current ? state.pointer.x * 0.28 : 0;
        const hoverPitch = isHoveredRef.current ? -state.pointer.y * 0.16 : 0;

        if (Math.abs(ang.y) < 12) {
          const yawError = wrapAngleRad(
            targetFlipYRef.current + hoverYaw - tmpEulerRef.current.y
          );
          const pitchError = hoverPitch - tmpEulerRef.current.x;

          card.applyTorqueImpulse(
            {
              x: (pitchError * 0.22 - ang.x * 0.05) * dt * 60,
              y: (yawError * 0.32 - ang.y * 0.08) * dt * 60,
              z: 0,
            },
            true
          );
        }
      }

      // Update Catmull-Rom strap curve points in-place (zero allocations)
      const p0 = anchor.translation();
      const p1 = j1.translation();
      const p2 = j2.translation();
      const p3 = j3.translation();
      const cardT = card.translation();
      const cardR = card.rotation();

      tmpCardQuatRef.current.set(cardR.x, cardR.y, cardR.z, cardR.w);
      tmpClipLocalRef.current
        .set(0, CARD_CLIP_ANCHOR_Y, 0)
        .applyQuaternion(tmpCardQuatRef.current);

      curvePointsRef.current[0].set(p0.x, p0.y, p0.z);
      curvePointsRef.current[1].set(p1.x, p1.y, p1.z);
      curvePointsRef.current[2].set(p2.x, p2.y, p2.z);
      curvePointsRef.current[3].set(p3.x, p3.y, p3.z);
      curvePointsRef.current[4].set(
        cardT.x + tmpClipLocalRef.current.x,
        cardT.y + tmpClipLocalRef.current.y,
        cardT.z + tmpClipLocalRef.current.z
      );

      // Evaluate strap ribbon mesh vertices in-place
      tmpEulerRef.current.setFromQuaternion(tmpCardQuatRef.current, "YXZ");
      const cardYawSin = Math.sin(tmpEulerRef.current.y);

      const posAttr = strapResources.geo.attributes
        .position as THREE.BufferAttribute;
      const arr = posAttr.array as Float32Array;

      for (let i = 0; i <= STRAP_SEGMENTS; i++) {
        const t = i / STRAP_SEGMENTS;
        curveRef.current.getPoint(t, tmpPointRef.current);
        curveRef.current.getTangent(t, tmpTangentRef.current);

        tmpSideRef.current.crossVectors(
          tmpTangentRef.current,
          forwardZRef.current
        );
        if (tmpSideRef.current.lengthSq() < 0.0001) {
          tmpSideRef.current.set(1, 0, 0);
        } else {
          tmpSideRef.current.normalize();
        }

        const twistOffset = t * t * cardYawSin * 0.25;
        const halfW = STRAP_HALF_WIDTH * (1 - t * 0.12);

        const lx = tmpPointRef.current.x - tmpSideRef.current.x * halfW;
        const ly = tmpPointRef.current.y - tmpSideRef.current.y * halfW;
        const lz =
          tmpPointRef.current.z -
          tmpSideRef.current.z * halfW +
          twistOffset * halfW;

        const rx = tmpPointRef.current.x + tmpSideRef.current.x * halfW;
        const ry = tmpPointRef.current.y + tmpSideRef.current.y * halfW;
        const rz =
          tmpPointRef.current.z +
          tmpSideRef.current.z * halfW -
          twistOffset * halfW;

        const idx = i * 6;
        arr[idx + 0] = lx;
        arr[idx + 1] = ly;
        arr[idx + 2] = lz;
        arr[idx + 3] = rx;
        arr[idx + 4] = ry;
        arr[idx + 5] = rz;
      }

      posAttr.needsUpdate = true;
      strapResources.geo.computeVertexNormals();
    });

    return (
      <>
        {/* Fixed Ceiling Anchor */}
        <RigidBody
          ref={anchorRef}
          type="fixed"
          position={[ANCHOR_POS[0], ANCHOR_POS[1], ANCHOR_POS[2]]}
          colliders={false}
        />

        {/* Damped Rope Joint Nodes (sensor colliders prevent card self-collision) */}
        <RigidBody
          ref={j1Ref}
          type="dynamic"
          position={[0, ANCHOR_POS[1] - ROPE_SEG_LEN, 0]}
          linearDamping={4}
          angularDamping={4}
          canSleep={false}
          colliders={false}
        >
          <BallCollider args={[0.1]} sensor mass={0.18} />
        </RigidBody>

        <RigidBody
          ref={j2Ref}
          type="dynamic"
          position={[0, ANCHOR_POS[1] - ROPE_SEG_LEN * 2, 0]}
          linearDamping={4}
          angularDamping={4}
          canSleep={false}
          colliders={false}
        >
          <BallCollider args={[0.1]} sensor mass={0.18} />
        </RigidBody>

        <RigidBody
          ref={j3Ref}
          type="dynamic"
          position={[0, ANCHOR_POS[1] - ROPE_SEG_LEN * 3, 0]}
          linearDamping={4}
          angularDamping={4}
          canSleep={false}
          colliders={false}
        >
          <BallCollider args={[0.1]} sensor mass={0.18} />
        </RigidBody>

        {/* Hanging Credential Card Rigid Body */}
        <RigidBody
          ref={cardRef}
          type={isDragging ? "kinematicPosition" : "dynamic"}
          position={[
            0,
            ANCHOR_POS[1] - ROPE_SEG_LEN * 3 - CARD_CLIP_ANCHOR_Y,
            0,
          ]}
          linearDamping={1.8}
          angularDamping={2.4}
          canSleep={false}
          colliders={false}
        >
          <CuboidCollider
            args={[CARD_WIDTH / 2, CARD_HEIGHT / 2, CARD_DEPTH / 2]}
            mass={1.2}
            restitution={0.1}
          />
          <IdBadgeCard
            isDark={isDark}
            portraitUrl={portraitUrl}
            onPointerOver={handleBadgePointerOver}
            onPointerOut={handleBadgePointerOut}
            onPointerDown={handleBadgePointerDown}
          />
        </RigidBody>

        {/* Woven Lanyard Ribbon Mesh */}
        <mesh
          geometry={strapResources.geo}
          material={strapResources.material}
          frustumCulled={false}
        />
      </>
    );
  }
);
