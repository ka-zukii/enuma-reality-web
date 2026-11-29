import { useEffect, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import { playerPos } from "@/lib/playerPosition";
import type { InteriorConfig } from "@/config/buildings";
import { NPC_TALK_RADIUS, type NpcConfig } from "@/config/npcs";
import { NpcFigure } from "@/components/NpcFigure";

function NpcOne({ npc }: { npc: NpcConfig }) {
  const [near, setNear] = useState(false);
  const [open, setOpen] = useState(false);
  const [line, setLine] = useState(0);
  const nearRef = useRef(false);
  const openRef = useRef(false);
  const lineRef = useRef(0);
  nearRef.current = near;
  openRef.current = open;
  lineRef.current = line;

  // Pantau jarak pemain setiap frame
  useFrame(() => {
    const d = Math.hypot(playerPos.x - npc.pos[0], playerPos.z - npc.pos[2]);
    const isNear = d <= NPC_TALK_RADIUS;
    if (isNear !== nearRef.current) setNear(isNear);
    if (!isNear && openRef.current) setOpen(false);
  });

  const advance = () => {
    if (lineRef.current < npc.dialog.length - 1) {
      setLine((l) => l + 1);
    } else {
      setOpen(false);
    }
  };

  // E saat dekat NPC: buka dialog atau lanjut kalimat. Capture + stopImmediatePropagation
  // supaya E tidak ikut memicu pintu atau duduk di kursi.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = document.activeElement?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (e.code === "Escape" && openRef.current) {
        setOpen(false);
        return;
      }
      if (e.code !== "KeyE" || e.repeat || !nearRef.current) return;
      e.stopImmediatePropagation();
      if (!openRef.current) {
        setLine(0);
        setOpen(true);
      } else {
        advance();
      }
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [npc]);

  return (
    <group position={npc.pos}>
      <group rotation={[0, npc.rotationY, 0]}>
        <NpcFigure look={npc.look} sitting={npc.pose === "sit"} />
      </group>

      {open && (
        <Html position={[0, npc.talkHeight, 0]} center zIndexRange={[30, 0]} style={{ pointerEvents: "auto" }}>
          <div className="w-64 rounded-2xl bg-white p-3 text-slate-800 shadow-2xl">
            <p className="text-xs font-bold text-blue-600">
              {npc.name} · {npc.role}
            </p>
            <p className="mt-2 text-[13px] leading-relaxed">{npc.dialog[line]}</p>
            <div className="mt-3 flex items-center justify-between">
              <span className="text-[10px] text-slate-400">E: lanjut · Esc: tutup</span>
              <div className="flex gap-2">
                <button
                  onClick={() => setOpen(false)}
                  className="rounded-full border border-slate-300 px-3 py-1 text-xs font-semibold hover:bg-slate-50"
                >
                  Tutup
                </button>
                <button
                  onClick={advance}
                  className="rounded-full bg-blue-600 px-3 py-1 text-xs font-bold text-white hover:bg-blue-700"
                >
                  {line < npc.dialog.length - 1 ? "Lanjut" : "Selesai"}
                </button>
              </div>
            </div>
          </div>
        </Html>
      )}
    </group>
  );
}

export function InteriorNpcs({ config }: { config: InteriorConfig }) {
  return (
    <>
      {(config.npcs ?? []).map((npc) => (
        <NpcOne key={npc.id} npc={npc} />
      ))}
    </>
  );
}