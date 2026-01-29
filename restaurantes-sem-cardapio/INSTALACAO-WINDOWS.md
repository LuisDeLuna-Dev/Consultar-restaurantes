# Instalação no Windows - Passo a Passo

## 1. Instalar o Node.js

### Opção A: Download Direto (Recomendado)

1. Acesse: https://nodejs.org/
2. Clique no botão verde "Download Node.js (LTS)"
3. Escolha a versão LTS (Long Term Support) - versão 20.x ou superior
4. Execute o instalador baixado (.msi)
5. Siga o instalador:
   - ✅ Aceite os termos
   - ✅ Deixe o caminho padrão
   - ✅ Marque "Automatically install the necessary tools" se aparecer
   - ✅ Clique em "Install"
6. Reinicie o terminal (feche e abra novamente)

### Opção B: Via Winget (Windows 11)

Se você tem Windows 11, pode usar o terminal:

```powershell
winget install OpenJS.NodeJS.LTS
```

### Verificar Instalação

Após instalar, abra um NOVO terminal PowerShell e digite:

```powershell
node --version
npm --version
```

Deve aparecer algo como:
```
v20.11.0
10.2.4
```

## 2. Instalar Dependências do Projeto

Agora sim, com o Node.js instalado:

### Backend

```powershell
cd restaurantes-sem-cardapio\backend
npm install
```

### Frontend

Abra OUTRO terminal (deixe o primeiro aberto) e execute:

```powershell
cd restaurantes-sem-cardapio\frontend
npm install
```

## 3. Iniciar o Aplicativo

### Terminal 1 - Backend

```powershell
cd restaurantes-sem-cardapio\backend
npm run dev
```

Você deve ver:
```
🚀 Servidor rodando na porta 3001
📍 http://localhost:3001
```

### Terminal 2 - Frontend

```powershell
cd restaurantes-sem-cardapio\frontend
npm run dev
```

Você deve ver:
```
VITE v5.0.0  ready in 500 ms

➜  Local:   http://localhost:5173/
```

## 4. Usar o Aplicativo

1. Abra o navegador
2. Acesse: http://localhost:5173
3. Digite uma cidade (ex: "São Paulo - Pinheiros")
4. Clique em "Buscar Estabelecimentos"

## Problemas Comuns

### "npm não é reconhecido"
- Reinicie o terminal após instalar o Node.js
- Se persistir, reinicie o computador
- Verifique se o Node.js foi instalado em `C:\Program Files\nodejs\`

### "Porta 3001 já está em uso"
- Outro programa está usando a porta
- Mude a porta no arquivo `backend\.env`:
  ```
  PORT=3002
  ```
- E no `frontend\src\services\api.js` mude a linha 3:
  ```javascript
  const API_BASE_URL = 'http://localhost:3002/api';
  ```

### "Porta 5173 já está em uso"
- Digite `o` no terminal do frontend para abrir em outra porta
- Ou edite `frontend\vite.config.js` e mude a porta

### Firewall do Windows
- Se aparecer popup do Windows Defender, clique em "Permitir acesso"

### Antivírus bloqueando
- Alguns antivírus bloqueiam o npm
- Adicione exceção para a pasta do projeto
- Ou temporariamente desabilite durante a instalação

## Atalhos Úteis

Para parar os servidores:
- Pressione `Ctrl + C` no terminal

Para limpar e reinstalar:
```powershell
# Backend
cd backend
Remove-Item node_modules -Recurse -Force
npm install

# Frontend
cd frontend
Remove-Item node_modules -Recurse -Force
npm install
```

## Links Úteis

- Node.js: https://nodejs.org/
- NPM Documentação: https://docs.npmjs.com/
- Tutorial Node.js: https://nodejs.dev/learn
