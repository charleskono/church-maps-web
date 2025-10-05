import type { Route } from "./+types/maps";
import { MapsPage } from "../../src/components/pages/MapsPage";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Mapas Musicais - Church Maps" },
    { name: "description", content: "Organize as escalas e arranjos das suas músicas" },
  ];
}

export default function Maps() {
  return <MapsPage />;
}
