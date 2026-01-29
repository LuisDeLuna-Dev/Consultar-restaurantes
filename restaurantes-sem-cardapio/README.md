# Restaurantes sem Cardápio Online

Aplicativo web para encontrar restaurantes, lanchonetes e docerias que ainda não possuem cardápio online, identificando oportunidades de mercado para serviços de digitalização.

## ✨ 100% Gratuito - Sem Cartão de Crédito!

Este aplicativo usa **OpenStreetMap** (Nominatim + Overpass API) que é completamente gratuito e open-source. Não é necessário:
- ❌ Cadastrar cartão de crédito
- ❌ Criar contas em serviços pagos
- ❌ Obter API keys
- ✅ Apenas instalar e usar!

## Funcionalidades

- Busca estabelecimentos por cidade/bairro
- Verifica múltiplas fontes:
  - Website próprio
  - Plataformas de delivery (iFood, Rappi, Uber Eats)
  - Redes sociais (Instagram, Facebook)
- Filtra apenas estabelecimentos SEM cardápio online
- Interface intuitiva e responsiva
- Visualização em cards com informações detalhadas

## Tecnologias Utilizadas

### Backend
- Node.js + Express
- OpenStreetMap (Nominatim + Overpass API) - 100% gratuito
- Axios (requisições HTTP)
- Cheerio (web scraping)

### Frontend
- React 18
- Vite (build tool)
- TailwindCSS (estilização)
- Axios (chamadas API)

## Pré-requisitos

- Node.js (versão 16 ou superior)
- NPM ou Yarn

**⚠️ Não tem o Node.js instalado?** Veja o guia completo: [INSTALACAO-WINDOWS.md](INSTALACAO-WINDOWS.md)

## Configuração

### 1. Instalar Dependências

```bash
# Backend
cd backend
npm install

# Frontend (em outro terminal)
cd frontend
npm install
```

### 2. Pronto para Usar!

O arquivo `backend/.env` já está configurado. Não precisa de API keys ou cartão de crédito!

```
PORT=3001
```

**100% Gratuito**: Usa OpenStreetMap que não exige cadastro ou pagamento.

## Como Usar

### 1. Iniciar o Backend

```bash
cd backend
npm run dev
```

O servidor estará rodando em: http://localhost:3001

### 2. Iniciar o Frontend

Em outro terminal:

```bash
cd frontend
npm run dev
```

O aplicativo estará disponível em: http://localhost:5173

### 3. Usar o Aplicativo

1. Abra http://localhost:5173 no navegador
2. Digite uma cidade ou bairro (ex: "São Paulo - Vila Madalena")
3. Selecione o tipo de estabelecimento
4. Clique em "Buscar Estabelecimentos"
5. Aguarde os resultados (pode levar alguns segundos)
6. Visualize os estabelecimentos sem cardápio online

## Estrutura do Projeto

```
restaurantes-sem-cardapio/
├── backend/
│   ├── src/
│   │   ├── server.js              # Servidor Express
│   │   ├── routes/
│   │   │   └── search.js          # Rota de busca
│   │   ├── services/
│   │   │   ├── googlePlaces.js    # Integração OpenStreetMap (Nominatim + Overpass)
│   │   │   ├── menuDetector.js    # Detector principal
│   │   │   ├── websiteChecker.js  # Verifica websites
│   │   │   ├── platformChecker.js # Verifica plataformas
│   │   │   └── socialMediaChecker.js # Verifica redes sociais
│   │   └── utils/
│   │       └── cache.js           # Sistema de cache
│   ├── package.json
│   └── .env
├── frontend/
│   ├── src/
│   │   ├── App.jsx                # Componente principal
│   │   ├── components/
│   │   │   ├── SearchBar.jsx      # Barra de busca
│   │   │   ├── ResultCard.jsx     # Card de resultado
│   │   │   ├── ResultList.jsx     # Lista de resultados
│   │   │   └── LoadingSpinner.jsx # Indicador de carregamento
│   │   ├── services/
│   │   │   └── api.js             # Cliente HTTP
│   │   └── main.jsx
│   ├── index.html
│   └── package.json
└── README.md
```

## Como Funciona

### Fluxo de Busca

1. Usuário insere localização
2. Backend usa Nominatim (OpenStreetMap) para geocodificar a localização
3. Busca estabelecimentos próximos usando Overpass API (OpenStreetMap)
4. Para cada estabelecimento, verifica:
   - Se tem website com cardápio
   - Se está em plataformas de delivery
   - Se tem cardápio em redes sociais
5. Retorna apenas os que NÃO têm cardápio online

### Critérios de Detecção

Um estabelecimento é considerado "sem cardápio online" quando:

- ❌ Não tem website ou o site não contém palavras-chave de cardápio
- ❌ Não foi encontrado em plataformas (iFood, Rappi, Uber Eats)
- ❌ Não tem indicadores de cardápio em redes sociais
- ❌ Não tem links de delivery no Instagram

## Limitações

### OpenStreetMap API
- 100% gratuito, mas com limite de requisições por segundo
- Dados podem estar desatualizados em algumas regiões
- Depende de contribuições da comunidade
- Pode ter menos estabelecimentos que bases comerciais

### Web Scraping
- Instagram e Facebook podem bloquear requisições
- Sites podem ter proteção anti-bot
- Algumas verificações podem não funcionar 100%

### Rate Limiting
- Respeitar políticas de uso justo do OpenStreetMap
- Não fazer muitas buscas rapidamente
- Aguardar alguns segundos entre buscas

## Melhorias Futuras

- [ ] Exportar resultados para CSV/Excel
- [ ] Sistema de autenticação
- [ ] Salvar estabelecimentos favoritos
- [ ] Histórico de buscas
- [ ] Notificações de novos estabelecimentos
- [ ] Sistema de pontuação (probabilidade de não ter cardápio)
- [ ] Integração com mais plataformas de delivery
- [ ] Modo offline com cache persistente

## Solução de Problemas

### Erro: "CORS policy"
- Certifique-se que o backend está rodando
- Verifique se a porta 3001 está livre

### Nenhum resultado encontrado
- Tente uma localização mais específica (ex: "São Paulo - Pinheiros" em vez de apenas "SP")
- OpenStreetMap pode não ter dados completos da região
- Veja os logs do backend para mais detalhes

### Busca muito lenta
- Overpass API pode estar sobrecarregada
- Aguarde alguns segundos e tente novamente
- Normal em áreas com muitos estabelecimentos

### Timeout na busca
- Overpass API tem limite de tempo de processamento
- Tente buscar por bairro específico em vez de cidade inteira
- Aguarde 1 minuto e tente novamente

## Licença

MIT

## Autor

Desenvolvido para identificar oportunidades de digitalização de pequenos negócios.
