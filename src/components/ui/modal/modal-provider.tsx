import { useModalStore } from "../../../stores/modalStore";
import { ModalWindow } from "./modal-window";

const ModalInstance = ({ modal, index }: { modal: any; index: number }) => {
  const { closeModal, minimizeModal, updateModal, focusModal, focusedId } = useModalStore();
  const isFocused = focusedId === modal.id;

  return (
    <ModalWindow
      modal={{ ...modal, isFocused }}
      index={index}
      onClose={() => closeModal(modal.id)}
      onMinimize={() => minimizeModal(modal.id)}
      onUpdate={(updates) => updateModal(modal.id, updates)}
      onSetFocus={() => focusModal(modal.id)}
    >
      {modal.content}
    </ModalWindow>
  );
};

export const ModalProvider = () => {
  const { modals } = useModalStore();

  return (
    <>
      {modals.map((modal, index) => (
        <ModalInstance key={modal.id} modal={modal} index={index} />
      ))}
    </>
  );
};
