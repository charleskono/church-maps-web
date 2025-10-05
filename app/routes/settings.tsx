import type { Route } from "./+types/settings";
import { SettingsPage } from "../../src/components/pages/SettingsPage";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Configurações - Church Maps" },
    { name: "description", content: "Configurações da aplicação" },
  ];
}

export default function Settings() {
  return <SettingsPage />;
}
