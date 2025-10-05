import type { Route } from "./+types/create-map";
import { Layout } from "../../src/components/layout/Layout";
import { CreateMapModal } from "../../src/components/modals/CreateMapModal";
import { useState } from "react";
import { Navigate } from "react-router";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Criar Mapa - Church Maps" },
    { name: "description", content: "Crie um novo mapa musical" },
  ];
}

export default function CreateMap() {
  const [showModal, setShowModal] = useState(true);

  const handleSubmit = (mapData: any) => {
    console.log('Criando novo mapa:', mapData);
    // Aqui você redirecionaria para a página de mapas ou fecharia o modal
    setShowModal(false);
  };

  const handleClose = () => {
    setShowModal(false);
  };

  if (!showModal) {
    return <Navigate to="/maps" replace />;
  }

  return (
    <Layout>
      <CreateMapModal
        isOpen={showModal}
        onClose={handleClose}
        onSubmit={handleSubmit}
      />
    </Layout>
  );
}
