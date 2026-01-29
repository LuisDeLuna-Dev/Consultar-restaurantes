# Como Funciona o OpenStreetMap

Este aplicativo usa APIs gratuitas do OpenStreetMap para encontrar estabelecimentos. Aqui está como funciona:

## APIs Utilizadas

### 1. Nominatim (Geocodificação)
- **O que faz**: Converte nome de cidade/bairro em coordenadas (latitude, longitude)
- **Exemplo**: "São Paulo - Pinheiros" → `-23.5629, -46.6997`
- **Gratuito**: Sim, 100%
- **Limite**: 1 requisição por segundo (respeitado automaticamente)
- **Documentação**: https://nominatim.org/

### 2. Overpass API (Busca de Estabelecimentos)
- **O que faz**: Busca estabelecimentos em um raio de 2km das coordenadas
- **Exemplo**: Busca todos os restaurantes, cafés e padarias próximos
- **Gratuito**: Sim, 100%
- **Limite**: Timeout de 25 segundos por consulta
- **Documentação**: https://overpass-api.de/

## Tipos de Estabelecimentos

O app busca por estas categorias no OpenStreetMap:

| Categoria | Tags OSM |
|-----------|----------|
| Restaurantes | `amenity=restaurant`, `amenity=fast_food` |
| Lanchonetes | `amenity=cafe`, `amenity=fast_food`, `amenity=bar` |
| Docerias | `amenity=bakery`, `amenity=confectionery`, `amenity=pastry` |
| Todos | Todas as categorias acima |

## Dados Retornados

Para cada estabelecimento, o OpenStreetMap fornece:

- ✅ Nome do estabelecimento
- ✅ Endereço (quando disponível)
- ✅ Coordenadas GPS (latitude, longitude)
- ✅ Website (quando cadastrado)
- ✅ Telefone (quando cadastrado)
- ✅ Tipo (restaurante, café, padaria, etc)

**Nota**: Avaliações (ratings) não estão disponíveis no OSM, então aparecem como 0.

## Limitações do OpenStreetMap

### Cobertura de Dados
- Depende de contribuições da comunidade
- Grandes cidades geralmente têm boa cobertura
- Cidades pequenas podem ter dados incompletos
- Alguns estabelecimentos podem não estar cadastrados

### Atualização
- Dados podem estar desatualizados
- Novos estabelecimentos podem demorar a aparecer
- Estabelecimentos fechados podem ainda constar

### Informações Incompletas
- Nem todos têm website/telefone cadastrado
- Endereços podem estar parciais
- Horários de funcionamento nem sempre disponíveis

## Como Melhorar os Dados

O OpenStreetMap é colaborativo! Você pode contribuir:

1. Acesse: https://www.openstreetmap.org/
2. Crie uma conta gratuita
3. Adicione estabelecimentos que faltam
4. Atualize informações desatualizadas
5. Suas contribuições ajudam todos os apps que usam OSM!

## Alternativas (Caso OSM não funcione)

Se o OpenStreetMap não tem dados suficientes da sua região, você pode:

### Opção 1: Foursquare Places API
- Tem tier gratuito (até 50.000 chamadas/mês)
- Melhor cobertura que OSM em algumas regiões
- Requer cadastro mas não precisa de cartão
- Website: https://location.foursquare.com/developer/

### Opção 2: Yelp Fusion API
- Tem tier gratuito (até 500 chamadas/dia)
- Boa cobertura em grandes cidades
- Requer cadastro (pode pedir cartão em alguns casos)
- Website: https://www.yelp.com/developers

### Opção 3: Web Scraping do Google Maps
- Mais complexo tecnicamente
- Pode violar termos de serviço do Google
- Menos confiável (estrutura muda frequentemente)
- Não recomendado para produção

## Boas Práticas

### Respeitar Limites
- ⏱️ Nominatim: Máximo 1 requisição por segundo
- ⏱️ Overpass: Timeout de 25 segundos
- 🚫 Não fazer requisições em loop
- ✅ Sempre aguardar resposta antes de nova busca

### Uso Justo
- Não fazer milhares de buscas
- Não usar para scraping massivo
- Não sobrecarregar as APIs
- Respeitar a comunidade open-source

### Identificação
- User-Agent configurado: `RestaurantFinder/1.0`
- Identifica o app para os servidores OSM
- Permite que OSM entre em contato se necessário

## Performance

### Primeira Busca
- Pode levar 5-10 segundos
- Nominatim + Overpass + Verificações
- Normal e esperado

### Buscas Seguintes
- Mais rápidas (cache)
- Resultados similares são reutilizados
- Cache expira em 24 horas

### Otimizações Implementadas
- Busca em raio de 2km (não muito amplo)
- Limite de 20 estabelecimentos
- Timeout adequado
- Tratamento de erros

## Comparação: OSM vs Google Places

| Aspecto | OpenStreetMap | Google Places |
|---------|---------------|---------------|
| Custo | Gratuito | $0-200/mês |
| API Key | Não precisa | Obrigatória |
| Cartão | Não precisa | Obrigatório |
| Cobertura | Boa em grandes cidades | Excelente globalmente |
| Ratings | Não disponível | Disponível |
| Fotos | Limitadas | Abundantes |
| Atualização | Comunidade | Google |
| Privacidade | Melhor | Rastreamento |

## Conclusão

O OpenStreetMap é uma excelente opção para projetos que:
- Não têm orçamento
- Valorizam privacidade
- Querem independência de Big Tech
- Estão em fase de desenvolvimento/teste
- Focam em grandes centros urbanos brasileiros

Para produção em escala ou cobertura global, considere migrar para APIs comerciais depois de validar o produto.
