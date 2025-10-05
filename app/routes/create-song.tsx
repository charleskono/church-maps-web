import type { Route } from "./+types/create-song";
import { Layout } from "../../src/components/layout/Layout";
import { CreateSongModal } from "../../src/components/modals/CreateSongModal";
import { useState } from "react";
import { Navigate } from "react-router";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Criar Cifra - Church Maps" },
    { name: "description", content: "Crie uma nova cifra musical" },
  ];
}

export default function CreateSong() {
  const [showModal, setShowModal] = useState(true);

  const handleSubmit = (songData: any) => {
    console.log('Criando nova cifra:', songData);
    // Aqui você redirecionaria para a página de músicas ou fecharia o modal
    setShowModal(false);
  };

  const handleClose = () => {
    setShowModal(false);
  };

  if (!showModal) {
    return <Navigate to="/songs" replace />;
  }

  return (
    <Layout>
      <CreateSongModal
        isOpen={showModal}
        onClose={handleClose}
        onSubmit={handleSubmit}
      />
    </Layout>
  );
}
