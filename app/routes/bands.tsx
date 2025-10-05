import type { Route } from "./+types/bands";
import { BandsPage } from "../../src/components/pages/BandsPage";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Bandas - Church Maps" },
    { name: "description", content: "Gerencie as bandas e escalas da sua igreja" },
  ];
}

export default function Bands() {
  return <BandsPage />;
}
