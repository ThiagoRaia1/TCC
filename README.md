# TCC — Plataforma de Roadmaps de Aprendizado

Aplicação multiplataforma desenvolvida com **React Native**, **Expo** e **Expo Router** para criação e acompanhamento de roadmaps personalizados de estudo.

A interface permite ao usuário organizar objetivos de aprendizado em etapas, acompanhar o progresso e acessar as próprias informações de perfil.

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

3. Inicie o projeto:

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

## Configuração

A aplicação utiliza autenticação baseada em token JWT. O token é armazenado no dispositivo por meio do **AsyncStorage** e validado na inicialização.

A comunicação com o backend é centralizada no diretório `services/`. Antes de executar funcionalidades que dependam da API, configure corretamente o endereço e os endpoints utilizados pelo serviço HTTP e pelo Socket.IO.

## Aplicação publicada

- Versão web: https://tcc-zeta-nine.vercel.app
- Repositório: https://github.com/ThiagoRaia1/TCC

## Licença

Este projeto ainda não possui uma licença definida.
