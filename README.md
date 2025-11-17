# 📦 LogsUp **Scanner & Consulta**

> Aplicação web para logística e inventário que permite importar planilhas, escanear códigos (QR/Barra) pela câmera e consultar itens filtrados em tempo real.
> 

---

## 📚 Sumário

- Visão Geral
- Arquitetura
- Funcionalidades
- Pré-requisitos
- Como rodar
- Variáveis de Ambiente (opcional)
- Como usar
- Estrutura de Pastas
- Boas Práticas
- Licença

---

## 💡 Visão Geral

O LogsUp **Scanner & Consulta** é uma aplicação web desenvolvida em **React**, projetada para acelerar processos de **conferência, inventário e logística interna**.

Ele integra:

- 📤 **Upload de planilhas** (CSV/XLSX)
- 📷 **Leitura de QR Code e código de barras** via câmera
- 🔍 **Busca automática e filtragem avançada**
- 📊 **Visualização organizada em tabela com paginação**

O objetivo é proporcionar uma ferramenta **rápida, prática e acessível diretamente do navegador**, sem necessidade de app mobile dedicado.

---

## 🏗️ Arquitetura

**Frontend (SPA):**

- React + Vite
- Bootstrap 5
- html5-qrcode
- PapaParse (CSV)
- XLSX (Excel)

**Execução:**

- Rodado 100% no navegador (client-side)
- Nenhum backend obrigatório
- Funciona offline após carregado (exceto uso da câmera)

**Scanner:**

- Leitura via **html5-qrcode**
- Suporte a câmera frontal/traseira
- Leitura contínua e automática

---

## 🧩 Funcionalidades

- 📤 **Upload de inventários** (`.csv` e `.xlsx`)
- 📷 **Scanner de QR Code / Código de Barras**
- 🔍 **Busca automática** após leitura do código
- 🎯 **Filtros avançados** por:
    - Produto
    - Localização
    - Filial
- 🧩 **Filtro global**
- 📊 **Tabela com paginação**
- 📱 **Interface totalmente responsiva**
- ⚡ Processamento instantâneo (tudo no navegador)

---

## 🛠️ Pré-requisitos

- Node.js 18+
- Git (opcional, para clonar o repositório)

---

## 🚀 Como rodar

### 1) Clonar o repositório

```bash
git clone <url-do-repo>
cd QRcodeScann

```

### 2) Instalar dependências

```bash
npm install
# ou
yarn install

```

### 3) Executar em modo desenvolvimento

```bash
npm run dev

```

O sistema abrirá em:

👉 [**http://localhost:5173**](http://localhost:5173/)

---

## ⚙️ Como usar

### 1) Upload da planilha

Carregue um arquivo `.csv` ou `.xlsx`.

A aplicação exibirá:

- Quantidade de linhas importadas
- Tabela com pré-visualização

### 2) Iniciar Scanner

Clique em **Iniciar Scanner** → conceda permissão para a câmera.

### 3) Escanear código

Aponte para o QR Code / Código de barras.

Assim que o código for detectado:

- Ele aparece no campo do scanner
- A tabela é automaticamente filtrada

### 4) Filtrar resultados

Use filtros por:

- Produto
- Localização
- Filial

Ou use o filtro global.

---

## 🗂️ Estrutura de Pastas

```
src/
 ├─ components/        # Componentes reutilizáveis
 ├─ pages/             # Páginas principais
 ├─ hooks/             # Hooks personalizados
 ├─ utils/             # Funções auxiliares (parsers, filtros)
 ├─ assets/            # Ícones, imagens
 └─ App.jsx

```

---

## ✅ Boas Práticas

- Usar planilhas com cabeçalhos padronizados:
    - `Produto`
    - `Localizacao`
    - `Filial`
    - `Código` (ou nome equivalente)
- Evite arquivos com colunas muito grandes ou acentuação inconsistente.
- Para melhor leitura, utilize ambientes bem iluminados.
- Prefira câmera traseira em dispositivos móveis.

---

## 📝 Licença

Projeto de **uso interno da LogsUp**. Distribuição externa não autorizada.
