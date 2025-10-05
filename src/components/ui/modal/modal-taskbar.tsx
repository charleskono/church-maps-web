import { useModalStore } from "../../../stores/modalStore";
import { Music } from "lucide-react";

export const ModalTaskbar = () => {
  const { modals, restoreModal, closeModal } = useModalStore();
  const minimizedModals = modals.filter(modal => modal.isMinimized);

  if (minimizedModals.length === 0) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-gray-200 border-t border-gray-300 p-2 z-50">
      <div className="flex gap-2 justify-start">
        {minimizedModals.map((modal) => {
          return (
            <div
              key={modal.id}
              className="flex items-center gap-2 bg-white border border-gray-300 px-3 py-2 rounded-md cursor-pointer hover:bg-gray-50 transition-colors group"
              onClick={() => restoreModal(modal.id)}
            >
              <Music className="w-4 h-4" />
              <span className="text-sm max-w-32 truncate">
                {modal.title}
              </span>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  closeModal(modal.id);
                }}
                className="w-4 h-4 rounded-full bg-red-500 hover:bg-red-600 transition-colors flex items-center justify-center opacity-20 group-hover:opacity-100"
              >
                <span className="text-xs text-white">×</span>
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
