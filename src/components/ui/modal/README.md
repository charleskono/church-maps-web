# Sistema de Modal

Sistema de modais arrastáveis, redimensionáveis e minimizáveis usando Zustand para gerenciamento de estado.

## Características

- ✅ Múltiplos modais simultâneos
- ✅ Arrastar e soltar (drag & drop)
- ✅ Redimensionável em todas as direções
- ✅ Minimizar/Restaurar
- ✅ Maximizar/Restaurar
- ✅ Barra de tarefas para modais minimizados
- ✅ Sistema de foco (z-index automático)
- ✅ Posicionamento automático em cascata

## Como Usar

### 1. Importar o hook

```tsx
import { useModalStore } from '../../stores/modalStore';
```

### 2. Abrir um modal

```tsx
const { openModal } = useModalStore();

// Abrir modal com conteúdo
openModal('Título do Modal', <SeuComponente />);
```

### 3. Exemplo completo

```tsx
import { useModalStore } from '../../stores/modalStore';
import { SongViewer } from './SongViewer';

function MinhaPage() {
  const { openModal } = useModalStore();

  const handleOpenSong = (song) => {
    openModal(song.title, <SongViewer song={song} />);
  };

  return (
    <button onClick={() => handleOpenSong(minhaMúsica)}>
      Abrir Música
    </button>
  );
}
```

## Componentes

### ModalProvider
Renderiza todos os modais ativos. Deve ser incluído no layout principal.

### ModalTaskbar
Barra de tarefas que mostra modais minimizados. Deve ser incluído no layout principal.

### ModalWindow
Componente interno que renderiza cada janela modal individual.

## Store (Zustand)

### Estado
- `modals`: Array de modais ativos
- `focusedId`: ID do modal com foco

### Ações
- `openModal(title, content)`: Abre novo modal
- `closeModal(id)`: Fecha modal
- `minimizeModal(id)`: Minimiza modal
- `restoreModal(id)`: Restaura modal minimizado
- `updateModal(id, updates)`: Atualiza propriedades do modal
- `focusModal(id)`: Define foco no modal

## Controles do Modal

### Botões do Header
- 🟡 Amarelo: Minimizar
- 🟢 Verde: Maximizar/Restaurar
- 🔴 Vermelho: Fechar

### Interações
- Arrastar: Clique e arraste no header
- Redimensionar: Arraste pelas bordas e cantos
- Foco: Clique em qualquer parte do modal
