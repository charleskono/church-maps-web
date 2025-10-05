import type { Route } from "./+types/home";
import { WorkspacePage } from "../../src/components/WorkspacePage";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Church Maps - Mapas Musicais" },
    { name: "description", content: "Gerencie suas músicas, mapas e escalas de forma organizada" },
  ];
}

export default function Home() {
  return <WorkspacePage />;
}
