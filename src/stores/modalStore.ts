import { create } from "zustand";

interface Modal {
  id: string;
  title: string;
  content: React.ReactNode;
  isMinimized: boolean;
  position: { x: number; y: number };
  size: { width: number; height: number };
}

interface ModalState {
  modals: Modal[];
  focusedId: string | null;
  openModal: (titleOrConfig: string | Partial<Modal> & { content: React.ReactNode }, content?: React.ReactNode) => void;
  closeModal: (id: string) => void;
  minimizeModal: (id: string) => void;
  restoreModal: (id: string) => void;
  updateModal: (id: string, updates: Partial<Modal>) => void;
  focusModal: (id: string) => void;
}

export const useModalStore = create<ModalState>((set, get) => ({
  modals: [],
  focusedId: null,

  openModal: (titleOrConfig: string | Partial<Modal> & { content: React.ReactNode }, content?: React.ReactNode) => {
    let config: Partial<Modal> & { content: React.ReactNode };
    
    if (typeof titleOrConfig === 'string') {
      config = { title: titleOrConfig, content: content! };
    } else {
      config = titleOrConfig;
    }

    const id = config.id || Date.now().toString();
    const width = config.size?.width || Math.min(1200, window.innerWidth * 0.8);
    const height = config.size?.height || Math.min(800, window.innerHeight * 0.8);

    const state = get();
    const offset = state.modals.length * 30;
    const baseX = (window.innerWidth - width) / 2;
    const baseY = (window.innerHeight - height) / 2;

    const x = config.position?.x || Math.min(baseX + offset, window.innerWidth - width - 20);
    const y = config.position?.y || Math.min(baseY + offset, window.innerHeight - height - 20);

    set((state) => ({
      modals: [
        ...state.modals,
        {
          id,
          title: config.title || 'Modal',
          content: config.content,
          isMinimized: false,
          position: { x, y },
          size: { width, height },
        },
      ],
      focusedId: id,
    }));
  },

  closeModal: (id: string) =>
    set((state) => ({
      modals: state.modals.filter((modal) => modal.id !== id),
      focusedId: state.focusedId === id ? null : state.focusedId,
    })),

  minimizeModal: (id: string) =>
    set((state) => ({
      modals: state.modals.map((modal) =>
        modal.id === id ? { ...modal, isMinimized: true } : modal
      ),
      focusedId: state.focusedId === id ? null : state.focusedId,
    })),

  restoreModal: (id: string) =>
    set((state) => ({
      modals: state.modals.map((modal) =>
        modal.id === id ? { ...modal, isMinimized: false } : modal
      ),
      focusedId: id,
    })),

  updateModal: (id: string, updates: Partial<Modal>) =>
    set((state) => ({
      modals: state.modals.map((modal) =>
        modal.id === id ? { ...modal, ...updates } : modal
      ),
    })),

  focusModal: (id: string) =>
    set(() => ({
      focusedId: id,
    })),
}));
