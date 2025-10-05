import type { Route } from "./+types/songs";
import { SongsPage } from "../../src/components/pages/SongsPage";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Músicas - Church Maps" },
    { name: "description", content: "Gerencie todas as suas músicas e cifras" },
  ];
}

export default function Songs() {
  return <SongsPage />;
}
