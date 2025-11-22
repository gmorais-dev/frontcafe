# Frontend Café da Manhã

Aplicação frontend React com TypeScript para gerenciar colaboradores do café da manhã.

## 🚀 Tecnologias

- **React 18** - Biblioteca para construção da interface
- **TypeScript** - Tipagem estática
- **Vite** - Build tool e dev server
- **React Router** - Roteamento
- **Axios** - Cliente HTTP para comunicação com a API

## 📋 Pré-requisitos

- Node.js 18+ instalado
- Backend Spring Boot rodando em `http://localhost:8080`

## 🛠️ Instalação

1. Instale as dependências:
```bash
npm install
```

2. Inicie o servidor de desenvolvimento:
```bash
npm run dev
```

A aplicação estará disponível em `http://localhost:3000`

## 📁 Estrutura do Projeto

```
src/
├── pages/              # Páginas da aplicação
│   ├── AdicionarColaborador.tsx
│   ├── AdicionarColaborador.css
│   ├── ListarColaboradores.tsx
│   └── ListarColaboradores.css
├── services/           # Serviços de API
│   └── api.ts         # Configuração do Axios e serviços
├── types/             # Definições de tipos TypeScript
│   └── Colaborador.ts
├── utils/             # Utilitários
│   └── validacao.ts   # Funções de validação
├── App.tsx            # Componente principal com rotas
├── App.css            # Estilos globais
└── main.tsx           # Ponto de entrada
```

## 🔌 Integração com Backend

A aplicação está configurada para se comunicar com o backend Spring Boot:

- **Base URL**: `http://localhost:8080/api`
- **Endpoints**:
  - `POST /colaboradores/adicionar` - Adiciona novo colaborador
  - `GET /colaboradores` - Lista todos os colaboradores

O proxy está configurado no `vite.config.ts` para facilitar o desenvolvimento.

## 📝 Funcionalidades

### Página de Listagem (`/`)
- Lista todos os colaboradores cadastrados
- Exibe nome, CPF e email
- Botão para adicionar novo colaborador
- Tratamento de erros e estados de carregamento

### Página de Adicionar (`/adicionar`)
- Formulário para cadastrar novo colaborador
- Validação de CPF (formato XXX.XXX.XXX-XX)
- Validação de email
- Formatação automática de CPF
- Feedback visual de sucesso/erro
- Redirecionamento automático após sucesso

## 🎨 Estilo

A aplicação utiliza um design moderno com:
- Gradientes coloridos
- Cards com sombras
- Animações suaves
- Layout responsivo

## 🔄 Próximos Passos

Conforme o backend avança, você pode adicionar:
- Página de edição de colaborador
- Página de detalhes
- Funcionalidade de deletar
- Integração com opções de café da manhã
- Filtros e busca na listagem

