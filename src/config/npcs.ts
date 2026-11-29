import type { Vec3 } from "@/config/buildings";
import { TEAM } from "@/config/enuma";
import type { NpcAppearance } from "@/components/NpcFigure";

/** Jarak maksimal dari NPC agar tombol "Bicara" muncul */
export const NPC_TALK_RADIUS = 0.8;

export interface NpcConfig {
  id: string;
  name: string;
  role: string;
  pos: Vec3;
  /** Arah hadap (radian), menghadap meja terdekat */
  rotationY: number;
  pose: "sit" | "stand";
  look: NpcAppearance;
  /** Tinggi kotak dialog di atas lantai (meter). Atur per NPC */
  talkHeight: number;
  dialog: string[];
}

/** Posisi (pusat dudukan kursi di GLB), pose, penampilan, dan tinggi dialog tiap anggota */
const PLACEMENT: Record<
  string,
  {
    pos: Vec3;
    rotationY: number;
    pose: "sit" | "stand";
    look: NpcAppearance;
    talkHeight: number;
  }
> = {
  gibran: {
    // Pusat dudukan Buat Duduk.012, menghadap MejaMasGibran
    pos: [-4.55, 0, 1.82],
    rotationY: 1.51,
    pose: "sit",
    look: {
      shirt: "#1e3a8a",
      pants: "#1f2937",
      skin: "#8d5524",
      hair: "#111827",
      hairStyle: 0,
    },
    talkHeight: 1.9,
  },
  redita: {
    // Pusat dudukan Buat Duduk.IoT, menghadap Meja.MasPutut
    pos: [-2.34, 0, 4.43],
    rotationY: 0.07,
    pose: "sit",
    look: {
      shirt: "#0f766e",
      pants: "#334155",
      skin: "#e0ac69",
      hair: "#334155",
      hairStyle: 1,
    },
    talkHeight: 1.9,
  },
  andreas: {
    // Pusat dudukan Buat Duduk.014, menghadap Meja.MasPutut.001
    pos: [2.45, 0, 7.59],
    rotationY: 3.05,
    pose: "sit",
    look: {
      shirt: "#f1f5f9",
      pants: "#1e293b",
      skin: "#c68642",
      hair: "#111827",
      hairStyle: 0,
    },
    talkHeight: 1.55,
  },
  puthut: {
    // Berdiri di depan meja, menghadap +Z (rotasi sudah dibalik)
    pos: [2.53, 0, 6.2],
    rotationY: 2.93,
    pose: "stand",
    look: {
      shirt: "#f59e0b",
      pants: "#0f172a",
      skin: "#8d5524",
      hair: "#111827",
      hairStyle: 0,
    },
    talkHeight: 2.25,
  },
};

export const ENUMA_NPCS: NpcConfig[] = TEAM.filter((m) => PLACEMENT[m.id]).map(
  (m) => {
    const p = PLACEMENT[m.id];
    return {
      id: m.id,
      name: m.name,
      role: m.role,
      pos: p.pos,
      rotationY: p.rotationY,
      pose: p.pose,
      look: p.look,
      talkHeight: p.talkHeight,
      dialog: [
        `Halo, saya ${m.name}, ${m.role} di Enuma Technology.`,
        `${m.desc}.`,
        "Ada yang bisa saya bantu?",
      ],
    };
  },
);