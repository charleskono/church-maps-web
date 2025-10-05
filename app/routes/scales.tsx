import type { Route } from "./+types/scales";
import { ScalesPage } from "../../src/components/pages/ScalesPage";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Escalas das Bandas - Church Maps" },
    { name: "description", content: "Organize as escalas musicais e cronogramas das bandas" },
  ];
}

export default function Scales() {
  return <ScalesPage />;
}
