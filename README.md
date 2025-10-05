# Church Maps - Web

Sistema completo de gestão musical para igrejas, desenvolvido com React, TypeScript e Tailwind CSS.

## 🎵 Funcionalidades

### Músicas
- Cadastro completo de cifras com acordes e letras
- Transposição automática de tom
- Metrônomo integrado com configurações avançadas
- Modo vocal (oculta acordes)
- Apito de afinação no tom atual
- Auto-scroll com velocidade ajustável
- Tap tempo para BPM
- Mapas musicais (talk back guides) integrados

### Escalas
- Visualização em calendário mensal
- Escalas automáticas para o ano todo
- Gestão de bandas por data e culto
- Edição de músicos por escala
- Seleção de repertório

### Músicos
- Cadastro com múltiplos instrumentos
- Disponibilidade (Sábados/Domingos/Ambos)
- Status (Disponível/Banco/Em Avaliação/Indisponível)
- Associação com múltiplas bandas
- Foto e contato

### Bandas
- Formação por slots de instrumentos
- 3 vocais, 1 guitarra, 1 violão, 1 baixo, 1 bateria, 1 teclado
- Líder e cultos associados
- Visualização de formação completa

### Devocionais
- Cadastro de reflexões sobre louvor
- Acesso à Bíblia online (4 sites integrados)
- Tags e versículos base
- Sistema de favoritos

## 🚀 Tecnologias

- **React 18.3.1** - Framework principal
- **TypeScript** - Tipagem estática
- **React Router** - Navegação
- **Tailwind CSS** - Estilização
- **Zustand** - Gerenciamento de estado (modais)
- **Heroicons** - Ícones
- **LocalStorage** - Persistência de dados

## 📦 Instalação

```bash
# Instalar dependências
pnpm install

# Rodar em desenvolvimento
pnpm run dev

# Build para produção
pnpm run build
```

## 🎨 Estrutura do Projeto

```
src/
├── components/
│   ├── pages/          # Páginas principais
│   ├── layout/         # Layouts e estrutura
│   └── ui/             # Componentes reutilizáveis
├── stores/             # Zustand stores
├── utils/              # Utilitários (transposição, etc)
└── routes/             # Configuração de rotas
```

## 💾 Dados Mockados

O sistema vem com dados de exemplo:
- 6 músicas
- 25 músicos
- 4 bandas
- Escalas para todo o ano de 2025
- 2 devocionais

## 🎯 Próximos Passos

- [ ] Integração com backend/API
- [ ] Autenticação de usuários
- [ ] Exportação de escalas em PDF
- [ ] Notificações para músicos
- [ ] Sincronização em nuvem

## 📝 Licença

MIT

## 👨‍💻 Autor

Desenvolvido para gestão musical de igrejas
