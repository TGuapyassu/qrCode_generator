# QR Code Generator

Aplicação web para gerar QR Codes estáticos a partir de um link ou de qualquer texto. A geração e o download acontecem no navegador. O conteúdo não é enviado a um servidor, não expira e não passa por encurtador ou redirecionamento.

## Requisitos

- Node.js 20 ou superior
- npm

## Instalação

```bash
npm install
```

## Execução

```bash
npm run dev
```

Abra o endereço indicado no terminal, em geral `http://localhost:5173`.

## Build

```bash
npm run build
```

Os arquivos estáticos ficam em `dist/`. Para visualizar o build:

```bash
npm run preview
```

## Testes

```bash
npm test
```

## Uso

1. Informe uma URL (`http` ou `https`) ou qualquer texto.
2. Clique em **Gerar QR Code**.
3. Baixe o PNG, copie o conteúdo ou gere outro QR Code.

O arquivo baixado se chama `qrcode.png`, tem fundo branco, módulos pretos, margem de segurança e pelo menos 1024×1024 pixels.
