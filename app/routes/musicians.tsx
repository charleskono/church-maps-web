import type { Route } from "./+types/musicians";
import { MusiciansPage } from "../../src/components/pages/MusiciansPage";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Músicos - Church Maps" },
    { name: "description", content: "Gerencie o cadastro de músicos da sua igreja" },
  ];
}

export default function Musicians() {
  return <MusiciansPage />;
}
