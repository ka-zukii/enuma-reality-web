import { useRef } from "react";
import {
  RiggedCharacter,
  type RigAnimation,
} from "@/components/avatar/RiggedCharacter";
import { AVATAR_SCALE } from "@/components/avatar/constants";

/** NPC memakai model GLB yang sama dengan avatar pemain, dengan skala yang sama */
export function NpcFigure({
  pose,
  modelUrl,
}: {
  pose: "sit" | "stand";
  modelUrl: string;
}) {
  const animRef = useRef<RigAnimation>(pose === "sit" ? "sit" : "idle");
  return (
    <group scale={AVATAR_SCALE}>
      <RiggedCharacter key={modelUrl} modelUrl={modelUrl} animRef={animRef} />
    </group>
  );
}