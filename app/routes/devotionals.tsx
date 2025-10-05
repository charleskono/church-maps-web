import type { Route } from "./+types/devotionals";
import { DevotionalsPage } from "../../src/components/pages/DevotionalsPage";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Devocionais - Church Maps" },
    { name: "description", content: "Reflexões e estudos bíblicos para o louvor" },
  ];
}

export default function Devotionals() {
  return <DevotionalsPage />;
}
