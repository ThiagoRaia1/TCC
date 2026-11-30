# TCC — Plataforma de Roadmaps de Aprendizado

Aplicação multiplataforma desenvolvida com **React Native**, **Expo** e **Expo Router** para criação e acompanhamento de roadmaps personalizados de estudo.

A interface permite ao usuário organizar objetivos de aprendizado em etapas, acompanhar o progresso e acessar as próprias informações de perfil. O projeto é composto por este aplicativo frontend e por uma API backend em repositório separado.

## Funcionalidades

- Autenticação com login e sessão persistida
- Validação de token JWT e gerenciamento automático de sessão
- Criação de roadmaps personalizados
- Visualização e gerenciamento de roadmaps
- Organização de etapas de estudo
- Acompanhamento do progresso de aprendizagem
- Tela de perfil do usuário
- Interface responsiva para Android, iOS e Web

## Tecnologias

### Frontend

- Expo 54
- React 19
- React Native 0.81
- Expo Router
- TypeScript
- AsyncStorage
- JWT Decode
- Socket.IO Client
- Lexical
- React Native WebView
- Lucide React Native

### Backend

- NestJS 11
- TypeScript
- PostgreSQL com TypeORM
- JWT para autenticação
- Supabase Client

## Estrutura do projeto

```text
app/              Telas e rotas da aplicação
app/auth/         Tela de autenticação
app/roadmap/      Criação e visualização de roadmaps
app/meuPerfil/    Informações do perfil do usuário
assets/           Ícones e imagens do aplicativo
context/          Contextos globais, incluindo autenticação
data/             Dados e recursos locais
interfaces/       Tipos e interfaces TypeScript
services/         Comunicação com APIs e serviços externos
styles/           Cores e estilos compartilhados
utils/            Funções utilitárias
```

## Pré-requisitos

- Node.js
- npm
- Expo CLI (opcional; pode ser executado pelo pacote local)
- Emulador Android/iOS ou navegador

## Como executar

1. Clone o repositório:

```bash
git clone https://github.com/ThiagoRaia1/TCC.git
cd TCC
```

2. Instale as dependências:

```bash
npm install
```

3. Configure a URL da API no arquivo `.env` na raiz do frontend:

```env
EXPO_PUBLIC_BACKEND_API_URL=https://backend-tcc-nu.vercel.app
```

O cliente HTTP do aplicativo usa essa variável como endereço base para as chamadas à API. Para usar um backend local, substitua o valor pela URL acessível a partir do dispositivo ou emulador.

4. Inicie o projeto:

```bash
npm start
```

Ou execute diretamente em uma plataforma:

```bash
npm run android
npm run ios
npm run web
```

## Scripts disponíveis

| Comando | Descrição |
|---|---|
| `npm start` | Inicia o servidor de desenvolvimento do Expo |
| `npm run android` | Abre o projeto no Android |
| `npm run ios` | Abre o projeto no iOS |
| `npm run web` | Executa o projeto no navegador |

## Backend

A API é mantida separadamente e desenvolvida com NestJS. Ela disponibiliza recursos para autenticação e gerenciamento de usuários, roadmaps, etapas, objetivos, referências, quizzes, questões, respostas, tentativas, cards e caderno de erros.

- Repositório: [ThiagoRaia1/backend-tcc](https://github.com/ThiagoRaia1/backend-tcc)
- URL publicada: https://backend-tcc-nu.vercel.app

Para executar ou configurar a API, consulte as instruções e variáveis de ambiente no repositório do backend.

## Aplicação publicada

- Aplicação web: https://tcc-zeta-nine.vercel.app
- Repositório frontend: https://github.com/ThiagoRaia1/TCC

## Licença

Este projeto ainda não possui uma licença definida.
