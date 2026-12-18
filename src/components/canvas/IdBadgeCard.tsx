"use client";

import { useEffect, useMemo, useState } from "react";
import type { ThreeEvent } from "@react-three/fiber";
import * as THREE from "three";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export const CARD_WIDTH = 2.16;
export const CARD_HEIGHT = 3.36;
export const CARD_RADIUS = 0.16;
export const CARD_DEPTH = 0.056;
export const CARD_CLIP_ANCHOR_Y = 2.12;

function buildRoundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
): void {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function createBadgeFrontCanvas(
  darkMode: boolean,
  portraitImg: HTMLImageElement | null,
  fontsReady: boolean
): HTMLCanvasElement {
  const W = 860;
  const H = 1340;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;

  const { identity } = PORTFOLIO_DATA;
  const sansFont = fontsReady ? '"Geist", system-ui, sans-serif' : "system-ui, sans-serif";
  const monoFont = fontsReady
    ? '"Geist Mono", ui-monospace, monospace'
    : "ui-monospace, monospace";

  const bgMain = darkMode ? "#111115" : "#FFFFFF";
  const bgSub = darkMode ? "#18181E" : "#F4F4F6";
  const ink = darkMode ? "#F4F4F5" : "#09090B";
  const inkSoft = darkMode ? "#A1A1AA" : "#52525B";
  const border = darkMode ? "rgba(255,255,255,0.12)" : "rgba(0,0,0,0.12)";
  const accent = darkMode ? "#10B981" : "#059669";

  ctx.fillStyle = bgMain;
  ctx.fillRect(0, 0, W, H);

  // Subtle architectural micro-grid
  ctx.strokeStyle = darkMode ? "rgba(255,255,255,0.035)" : "rgba(0,0,0,0.04)";
  ctx.lineWidth = 1;
  for (let x = 0; x < W; x += 48) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, H);
    ctx.stroke();
  }
  for (let y = 0; y < H; y += 48) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(W, y);
    ctx.stroke();
  }

  // Top metallic header accent band
  const grad = ctx.createLinearGradient(0, 0, W, 240);
  grad.addColorStop(
    0,
    darkMode ? "rgba(16,185,129,0.22)" : "rgba(5,150,105,0.14)"
  );
  grad.addColorStop(
    0.55,
    darkMode ? "rgba(16,185,129,0.04)" : "rgba(5,150,105,0.03)"
  );
  grad.addColorStop(1, "transparent");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, 260);

  // Lanyard Slot Cutout visual frame at top center
  ctx.fillStyle = darkMode ? "#050507" : "#D4D4D8";
  buildRoundedRectPath(ctx, W / 2 - 92, 46, 184, 34, 17);
  ctx.fill();
  ctx.strokeStyle = border;
  ctx.lineWidth = 3;
  ctx.stroke();

  // Top Brand Header row
  ctx.fillStyle = ink;
  ctx.font = `600 28px ${monoFont}`;
  ctx.fillText("MYDAVE // CREDENTIAL", 58, 152);

  // Live Verified Pill
  ctx.fillStyle = darkMode
    ? "rgba(16,185,129,0.16)"
    : "rgba(5,150,105,0.12)";
  buildRoundedRectPath(ctx, W - 235, 120, 177, 44, 22);
  ctx.fill();
  ctx.fillStyle = accent;
  ctx.beginPath();
  ctx.arc(W - 208, 142, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.font = `600 20px ${monoFont}`;
  ctx.fillText("VERIFIED", W - 188, 149);

  // Divider
  ctx.strokeStyle = border;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(58, 190);
  ctx.lineTo(W - 58, 190);
  ctx.stroke();

  // Portrait / Monogram Frame
  const frameX = 58;
  const frameY = 232;
  const frameW = W - 116;
  const frameH = 480;

  ctx.save();
  buildRoundedRectPath(ctx, frameX, frameY, frameW, frameH, 32);
  ctx.clip();

  if (portraitImg && portraitImg.complete && portraitImg.naturalWidth > 0) {
    const scale = Math.max(
      frameW / portraitImg.naturalWidth,
      frameH / portraitImg.naturalHeight
    );
    const drawW = portraitImg.naturalWidth * scale;
    const drawH = portraitImg.naturalHeight * scale;
    ctx.drawImage(
      portraitImg,
      frameX + (frameW - drawW) / 2,
      frameY + (frameH - drawH) / 2,
      drawW,
      drawH
    );
  } else {
    const avGrad = ctx.createLinearGradient(
      frameX,
      frameY,
      frameX + frameW,
      frameY + frameH
    );
    avGrad.addColorStop(0, darkMode ? "#18181F" : "#ECEDF0");
    avGrad.addColorStop(1, darkMode ? "#0C0C10" : "#E2E4E9");
    ctx.fillStyle = avGrad;
    ctx.fillRect(frameX, frameY, frameW, frameH);

    ctx.strokeStyle = darkMode
      ? "rgba(16,185,129,0.18)"
      : "rgba(5,150,105,0.20)";
    ctx.lineWidth = 2;
    [120, 185, 250].forEach((radius) => {
      ctx.beginPath();
      ctx.arc(W / 2, frameY + frameH / 2, radius, 0, Math.PI * 2);
      ctx.stroke();
    });

    ctx.strokeStyle = darkMode
      ? "rgba(255,255,255,0.10)"
      : "rgba(0,0,0,0.10)";
    ctx.beginPath();
    ctx.moveTo(W / 2 - 290, frameY + frameH / 2);
    ctx.lineTo(W / 2 + 290, frameY + frameH / 2);
    ctx.moveTo(W / 2, frameY + 35);
    ctx.lineTo(W / 2, frameY + frameH - 35);
    ctx.stroke();

    ctx.fillStyle = darkMode ? "#09090B" : "#FFFFFF";
    ctx.beginPath();
    ctx.arc(W / 2, frameY + frameH / 2, 118, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = accent;
    ctx.lineWidth = 4;
    ctx.stroke();

    ctx.fillStyle = ink;
    ctx.font = `700 104px ${sansFont}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(identity.monogram, W / 2, frameY + frameH / 2 + 4);
    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";

    ctx.fillStyle = inkSoft;
    ctx.font = `500 18px ${monoFont}`;
    ctx.fillText("CAM // PORTRAIT_SLOT", frameX + 26, frameY + 38);
    ctx.fillText("PH-UTC+8", frameX + frameW - 122, frameY + frameH - 22);
  }
  ctx.restore();

  ctx.strokeStyle = border;
  ctx.lineWidth = 3;
  buildRoundedRectPath(ctx, frameX, frameY, frameW, frameH, 32);
  ctx.stroke();

  // Identity Name & Role Block
  ctx.fillStyle = ink;
  ctx.font = `700 62px ${sansFont}`;
  ctx.fillText("BONDAVE", 58, 804);
  ctx.fillText("MONTON", 58, 872);

  ctx.fillStyle = accent;
  ctx.fillRect(58, 902, 64, 6);
  ctx.font = `600 26px ${monoFont}`;
  ctx.fillText(identity.badgeRole, 140, 914);

  // Stack Spec Panel
  ctx.fillStyle = bgSub;
  buildRoundedRectPath(ctx, 58, 960, W - 116, 176, 22);
  ctx.fill();
  ctx.strokeStyle = border;
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = inkSoft;
  ctx.font = `500 20px ${monoFont}`;
  ctx.fillText("PLATFORM CLEARANCE", 90, 1006);

  ctx.fillStyle = ink;
  ctx.font = `600 26px ${monoFont}`;
  ctx.fillText(identity.badgeClearance, 90, 1052);

  ctx.fillStyle = inkSoft;
  ctx.font = `500 20px ${monoFont}`;
  ctx.fillText(`GITHUB: ${identity.githubHandle}`, 90, 1102);

  // Bottom Serial & Barcode
  ctx.fillStyle = inkSoft;
  ctx.font = `500 22px ${monoFont}`;
  ctx.fillText(identity.badgeSerial, 58, 1218);

  ctx.fillStyle = ink;
  const barStart = W - 268;
  const barWidths = [
    4, 2, 7, 3, 2, 6, 4, 2, 8, 3, 5, 2, 3, 7, 2, 4, 6, 3, 2, 5,
  ];
  let bx = barStart;
  barWidths.forEach((bw, idx) => {
    if (idx % 2 === 0 || bw > 3) {
      ctx.fillRect(bx, 1184, bw, 46);
    }
    bx += bw + 4;
  });

  // Bottom Emerald Foil Strip
  const foil = ctx.createLinearGradient(58, 0, W - 58, 0);
  foil.addColorStop(0, accent);
  foil.addColorStop(0.5, "#34D399");
  foil.addColorStop(1, darkMode ? "#065F46" : "#047857");
  ctx.fillStyle = foil;
  buildRoundedRectPath(ctx, 58, 1264, W - 116, 14, 7);
  ctx.fill();

  return canvas;
}

function createBadgeBackCanvas(
  darkMode: boolean,
  fontsReady: boolean
): HTMLCanvasElement {
  const W = 860;
  const H = 1340;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;

  const { identity } = PORTFOLIO_DATA;
  const monoFont = fontsReady
    ? '"Geist Mono", ui-monospace, monospace'
    : "ui-monospace, monospace";

  const bgMain = darkMode ? "#0E0E12" : "#F8F8FA";
  const bgSub = darkMode ? "#16161C" : "#FFFFFF";
  const ink = darkMode ? "#F4F4F5" : "#09090B";
  const inkSoft = darkMode ? "#A1A1AA" : "#52525B";
  const border = darkMode ? "rgba(255,255,255,0.12)" : "rgba(0,0,0,0.12)";
  const accent = darkMode ? "#10B981" : "#059669";

  ctx.fillStyle = bgMain;
  ctx.fillRect(0, 0, W, H);

  // Lanyard Slot Cutout
  ctx.fillStyle = darkMode ? "#050507" : "#D4D4D8";
  buildRoundedRectPath(ctx, W / 2 - 92, 46, 184, 34, 17);
  ctx.fill();

  // Magnetic Stripe
  ctx.fillStyle = darkMode ? "#1F1F26" : "#18181B";
  ctx.fillRect(0, 128, W, 116);
  ctx.fillStyle = accent;
  ctx.fillRect(0, 240, W, 4);

  // Technical Header
  ctx.fillStyle = accent;
  ctx.font = `600 24px ${monoFont}`;
  ctx.fillText("ENGINEERING SPECIFICATION // BACK", 58, 314);

  // Info Card
  ctx.fillStyle = bgSub;
  buildRoundedRectPath(ctx, 58, 348, W - 116, 360, 24);
  ctx.fill();
  ctx.strokeStyle = border;
  ctx.lineWidth = 2;
  ctx.stroke();

  const rows: ReadonlyArray<readonly [string, string]> = [
    ["HOLDER", identity.name],
    ["DISCIPLINE", "iOS • Android • RN • Flutter"],
    ["FOCUS", "Offline-First & 120Hz Motion"],
    ["REPOSITORY", "monjeth-cyber/MyDAVE_Portfolio"],
    ["LOCATION", identity.location],
  ];

  rows.forEach(([k, v], i) => {
    const y = 412 + i * 62;
    ctx.fillStyle = inkSoft;
    ctx.font = `500 19px ${monoFont}`;
    ctx.fillText(k, 90, y);

    ctx.fillStyle = ink;
    ctx.font = `600 22px ${monoFont}`;
    ctx.fillText(v, 286, y);
  });

  // Deterministic QR Matrix Emblem
  const qrSize = 240;
  const qrX = (W - qrSize) / 2;
  const qrY = 760;

  ctx.fillStyle = "#FFFFFF";
  buildRoundedRectPath(ctx, qrX - 24, qrY - 24, qrSize + 48, qrSize + 48, 22);
  ctx.fill();

  const cells = 15;
  const cellPx = qrSize / cells;
  ctx.fillStyle = "#09090B";

  for (let r = 0; r < cells; r++) {
    for (let c = 0; c < cells; c++) {
      const isTopLeft = r < 5 && c < 5;
      const isTopRight = r < 5 && c >= cells - 5;
      const isBotLeft = r >= cells - 5 && c < 5;

      let fill = false;
      if (isTopLeft || isTopRight || isBotLeft) {
        const lr = r < 5 ? r : r - (cells - 5);
        const lc = c < 5 ? c : c - (cells - 5);
        fill =
          lr === 0 || lr === 4 || lc === 0 || lc === 4 || (lr === 2 && lc === 2);
      } else {
        const seed = (r * 31 + c * 17 + r * c * 7) % 11;
        fill = seed < 5;
      }

      if (fill) {
        ctx.fillRect(
          Math.floor(qrX + c * cellPx),
          Math.floor(qrY + r * cellPx),
          Math.ceil(cellPx) - 1,
          Math.ceil(cellPx) - 1
        );
      }
    }
  }

  ctx.fillStyle = inkSoft;
  ctx.font = `500 21px ${monoFont}`;
  ctx.textAlign = "center";
  ctx.fillText("GITHUB.COM/MONJETH-CYBER", W / 2, 1084);
  ctx.fillText("TAP FLIP OR DRAG TO INSPECT FRONT", W / 2, 1124);

  ctx.fillStyle = border;
  ctx.fillRect(58, 1184, W - 116, 2);
  ctx.fillStyle = inkSoft;
  ctx.font = `500 18px ${monoFont}`;
  ctx.fillText("MYDAVE_PORTFOLIO // ENGINEERED FOR MOBILE CRAFT", W / 2, 1236);
  ctx.textAlign = "left";

  return canvas;
}

function createRoundedCardShape(w: number, h: number, r: number): THREE.Shape {
  const s = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r);
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h);
  s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  return s;
}

function createNormalizedFaceGeo(
  w: number,
  h: number,
  r: number
): THREE.ShapeGeometry {
  const geo = new THREE.ShapeGeometry(createRoundedCardShape(w, h, r), 24);
  const pos = geo.attributes.position;
  const uv = new Float32Array(pos.count * 2);
  for (let i = 0; i < pos.count; i++) {
    uv[i * 2] = (pos.getX(i) + w / 2) / w;
    uv[i * 2 + 1] = (pos.getY(i) + h / 2) / h;
  }
  geo.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
  return geo;
}

interface IdBadgeCardProps {
  readonly isDark: boolean;
  readonly portraitUrl: string | null;
  readonly onPointerOver: () => void;
  readonly onPointerOut: () => void;
  readonly onPointerDown: (event: ThreeEvent<PointerEvent>) => void;
}

export function IdBadgeCard({
  isDark,
  portraitUrl,
  onPointerOver,
  onPointerOut,
  onPointerDown,
}: IdBadgeCardProps) {
  const [loadedPortrait, setLoadedPortrait] =
    useState<HTMLImageElement | null>(null);
  const [fontsReady, setFontsReady] = useState(false);

  // Load portrait gracefully with monogram fallback on absence or error
  useEffect(() => {
    if (!portraitUrl) {
      return;
    }

    let cancelled = false;
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      if (!cancelled) {
        setLoadedPortrait(img);
      }
    };
    img.onerror = () => {
      if (!cancelled) {
        setLoadedPortrait(null);
      }
    };
    img.src = portraitUrl;

    return () => {
      cancelled = true;
    };
  }, [portraitUrl]);

  // Redraw crisp HiDPI textures once Geist & Geist Mono web fonts finish loading
  useEffect(() => {
    let active = true;
    if (typeof document !== "undefined" && document.fonts?.ready) {
      void document.fonts.ready.then(() => {
        if (active) {
          setFontsReady(true);
        }
      });
    }
    return () => {
      active = false;
    };
  }, []);

  const geometries = useMemo(() => {
    const cardShape = createRoundedCardShape(
      CARD_WIDTH,
      CARD_HEIGHT,
      CARD_RADIUS
    );
    const extrude = new THREE.ExtrudeGeometry(cardShape, {
      depth: CARD_DEPTH,
      bevelEnabled: true,
      bevelSegments: 4,
      steps: 1,
      bevelSize: 0.018,
      bevelThickness: 0.018,
    });
    extrude.center();

    const face = createNormalizedFaceGeo(
      CARD_WIDTH * 0.992,
      CARD_HEIGHT * 0.992,
      CARD_RADIUS * 0.95
    );
    const hit = new THREE.BoxGeometry(
      CARD_WIDTH * 1.18,
      CARD_HEIGHT * 1.14,
      0.48
    );

    const collar = new THREE.BoxGeometry(0.46, 0.16, 0.12);
    const swivel = new THREE.CylinderGeometry(0.07, 0.085, 0.18, 20);
    const ring = new THREE.TorusGeometry(0.13, 0.032, 12, 24);
    const tab = new THREE.BoxGeometry(0.28, 0.18, 0.11);

    return { extrude, face, hit, collar, swivel, ring, tab };
  }, []);

  const frontTexture = useMemo(() => {
    const front = new THREE.CanvasTexture(
      createBadgeFrontCanvas(isDark, loadedPortrait, fontsReady)
    );
    front.colorSpace = THREE.SRGBColorSpace;
    front.anisotropy = 4;
    return front;
  }, [isDark, loadedPortrait, fontsReady]);

  const backTexture = useMemo(() => {
    const back = new THREE.CanvasTexture(
      createBadgeBackCanvas(isDark, fontsReady)
    );
    back.colorSpace = THREE.SRGBColorSpace;
    back.anisotropy = 4;
    return back;
  }, [isDark, fontsReady]);

  useEffect(() => {
    return () => {
      frontTexture.dispose();
    };
  }, [frontTexture]);

  useEffect(() => {
    return () => {
      backTexture.dispose();
    };
  }, [backTexture]);

  useEffect(() => {
    return () => {
      Object.values(geometries).forEach((g) => g.dispose());
    };
  }, [geometries]);

  const faceOffsetZ = CARD_DEPTH / 2 + 0.0195;
  const clipBaseY = CARD_HEIGHT / 2;

  return (
    <group>
      {/* Extruded Rounded Card Core */}
      <mesh geometry={geometries.extrude}>
        <meshStandardMaterial
          color={isDark ? 0x26262e : 0xd4d4d8}
          metalness={0.55}
          roughness={0.32}
        />
      </mesh>

      {/* Front HiDPI Credential Faceplate */}
      <mesh geometry={geometries.face} position={[0, 0, faceOffsetZ]}>
        <meshPhysicalMaterial
          map={frontTexture}
          roughness={0.24}
          metalness={0.06}
          clearcoat={0.85}
          clearcoatRoughness={0.16}
        />
      </mesh>

      {/* Back HiDPI Credential Faceplate */}
      <mesh
        geometry={geometries.face}
        position={[0, 0, -faceOffsetZ]}
        rotation={[0, Math.PI, 0]}
      >
        <meshPhysicalMaterial
          map={backTexture}
          roughness={0.28}
          metalness={0.08}
          clearcoat={0.72}
          clearcoatRoughness={0.22}
        />
      </mesh>

      {/* Invisible Enlarged Hit-Box for Effortless Touch & Mouse Grabbing */}
      <mesh
        geometry={geometries.hit}
        onPointerOver={(e) => {
          e.stopPropagation();
          onPointerOver();
        }}
        onPointerOut={(e) => {
          e.stopPropagation();
          onPointerOut();
        }}
        onPointerDown={onPointerDown}
      >
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>

      {/* Brushed Metallic Clasp, Swivel Barrel & Strap Collar */}
      <mesh geometry={geometries.tab} position={[0, clipBaseY + 0.01, 0]}>
        <meshStandardMaterial color={0xd4d4d8} metalness={0.92} roughness={0.22} />
      </mesh>
      <mesh
        geometry={geometries.ring}
        position={[0, clipBaseY + 0.1, 0]}
        rotation={[0, Math.PI / 2, 0]}
      >
        <meshStandardMaterial color={0xd4d4d8} metalness={0.92} roughness={0.22} />
      </mesh>
      <mesh geometry={geometries.swivel} position={[0, clipBaseY + 0.29, 0]}>
        <meshStandardMaterial color={0xd4d4d8} metalness={0.92} roughness={0.22} />
      </mesh>
      <mesh geometry={geometries.collar} position={[0, clipBaseY + 0.44, 0]}>
        <meshStandardMaterial color={0x27272a} metalness={0.78} roughness={0.32} />
      </mesh>
    </group>
  );
}
