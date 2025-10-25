# 📋 Resumo do Projeto - Amazonas E-commerce

## 🎯 Objetivo
Projetar e implementar uma arquitetura de dados NoSQL escalável para e-commerce usando MongoDB com sharding e replicação.

## 📊 Coleções Projetadas (5)

### 1. **customers** (Clientes)
**Campos Principais:**
- `customer_id` (String) - ID único do cliente
- `name` (String) - Nome completo
- `email` (String) - Email (único)
- `phone` (String) - Telefone
- `address` (Object) - Endereço embedded
- `registration_date` (Date) - Data de cadastro
- `preferences` (Array) - Preferências de produtos
- `status` (String) - Status (active/inactive)

**Justificativa:** Armazena informações dos clientes de forma desnormalizada com endereço embedded para evitar joins.

### 2. **products** (Produtos)
**Campos Principais:**
- `product_id` (String) - ID único do produto
- `name` (String) - Nome do produto
- `description` (String) - Descrição
- `price` (Number) - Preço
- `category` (String) - **Shard Key**
- `brand` (String) - Marca
- `stock_quantity` (Number) - Estoque
- `attributes` (Object) - Atributos específicos
- `image_url` (String) - URL da imagem
- `created_at` (Date) - Data de criação

**Sharding:** Por `category` para distribuir produtos por tipo (Electronics, Clothing, Books, Home).

### 3. **orders** (Pedidos) ⭐ Desnormalizada
**Campos Principais:**
- `order_id` (String) - ID único do pedido
- `customer_id` (String) - ID do cliente
- `customer_info` (Object) - **Embedded** dados do cliente
- `items` (Array) - **Embedded** produtos do pedido
- `subtotal` (Number) - Subtotal
- `shipping_cost` (Number) - Custo de envio
- `total` (Number) - Total
- `status` (String) - Status do pedido
- `order_date` (Date) - **Shard Key**
- `shipping_address` (Object) - Endereço de entrega
- `payment_status` (String) - Status do pagamento

**Desnormalização:** 
- Dados do cliente são embedded para evitar join
- Itens do pedido são embedded com preços fixos (evita mudanças de preço futuras)
- Endereço de entrega é copiado para histórico

**Sharding:** Por `order_date` para distribuir pedidos por data (útil para relatórios temporais).

### 4. **cart_items** (Itens do Carrinho)
**Campos Principais:**
- `cart_id` (String) - ID do carrinho
- `customer_id` (String) - **Shard Key**
- `product_id` (String) - ID do produto
- `product_info` (Object) - **Embedded** informações do produto
- `quantity` (Number) - Quantidade
- `unit_price` (Number) - Preço unitário
- `total_price` (Number) - Preço total
- `added_at` (Date) - Data de adição

**Sharding:** Por `customer_id` para agrupar todos os itens de um cliente no mesmo shard.

### 5. **product_reviews** (Avaliações)
**Campos Principais:**
- `review_id` (String) - ID único da avaliação
- `product_id` (String) - **Shard Key**
- `customer_id` (String) - ID do cliente
- `customer_name` (String) - **Embedded** nome do cliente
- `rating` (Number) - Nota (1-5)
- `comment` (String) - Comentário
- `review_date` (Date) - Data da avaliação
- `helpful_count` (Number) - Contador de útil
- `verified_purchase` (Boolean) - Compra verificada

**Sharding:** Por `product_id` para agrupar todas avaliações de um produto no mesmo shard.

## 🏗️ Arquitetura de Escalabilidade

### Replicação
**Configuração:** Cada shard tem um Replica Set com 3 membros:
- 1 **Primary**: Aceita escritas e leituras
- 1 **Secondary**: Só leituras, réplica do Primary
- 1 **Arbiter**: Participa na eleição do Primary, não armazena dados

**Benefícios:**
- ✅ Alta disponibilidade (failover automático)
- ✅ Suporte a leituras distribuídas
- ✅ Backup automático
- ✅ Load balancing de leituras

### Sharding
**Configuração:** 2 Shards no cluster

**Shard 1 - Products:**
- Responsável por: `products` collection
- Shard Key: `category`
- Justificativa: Produtos são consultados principalmente por categoria, mantendo dados relacionados juntos.

**Shard 2 - Orders:**
- Responsável por: `orders` collection  
- Shard Key: `order_date`
- Justificativa: Pedidos são consultados frequentemente por período, facilitando relatórios e análises temporais.

**Collections Distribuídas:**
- `customers`: Shard Key `customer_id` (distribuição hash)
- `cart_items`: Shard Key `customer_id` (agrupamento por cliente)
- `product_reviews`: Shard Key `product_id` (agrupamento por produto)

**Benefícios:**
- ✅ Suporta crescimento horizontal ilimitado
- ✅ Reduz carga em cada servidor
- ✅ Permite distribuição geográfica
- ✅ Melhora performance em grandes volumes

### Config Server
**Configuração:** 3 instâncias em Replica Set
- Armazena metadados de sharding
- É essencial para o funcionamento do cluster

### Mongos Router
**Funcionalidade:** Roteador de queries
- Ponto de entrada único para o cluster
- Envia queries para os shards corretos
- Combina resultados de múltiplos shards

## 📈 Estratégias de Escalabilidade

### Crescimento de Dados
1. **Particionamento Temporal:** Orders antigos (>12 meses) podem ser arquivados
2. **Adição de Shards:** Novos shards podem ser adicionados dinamicamente
3. **Indexação:** Índices compostos em campos frequentes de consulta

### Alta Concorrência
1. **Read Preference:** Leituras podem ser direcionadas para secondaries
2. **Write Concern:** Configurações de consistência para escritas
3. **Connection Pooling:** Pool de conexões para reduzir overhead
4. **Caching:** Redis ou Memcached para dados frequentemente acessados

## 🔧 Tecnologias Utilizadas

- **MongoDB 7.0** - Banco de dados NoSQL
- **Docker & Docker Compose** - Orquestração de containers
- **MongoDB Express** - Interface web para gerenciamento
- **MongoDB Shell (mongosh)** - Linha de comando

## ✅ Entregáveis Completos

- ✅ 5 coleções modeladas (customers, products, orders, cart_items, product_reviews)
- ✅ Estrutura desnormalizada com embedded documents
- ✅ Sharding configurado em todas as coleções
- ✅ Replication configurada (Replica Sets)
- ✅ Config Server implementado
- ✅ Mongos Router implementado
- ✅ Dados de exemplo populados
- ✅ Arquitetura funcional em Docker
- ✅ Scripts de inicialização automática
- ✅ Documentação completa

## 🎓 Conceitos Aplicados

1. **Modelagem NoSQL:** Design focado em consultas, não em normalização
2. **Denormalização:** Dados duplicados para evitar joins
3. **Embedded Documents:** Relacionamentos 1:1 e 1:N incorporados
4. **Sharding:** Particionamento horizontal de dados
5. **Replication:** Alta disponibilidade e performance
6. **Escalabilidade Horizontal:** Crescimento através de novos servidores

## 🚀 Como Usar

1. Inicie o Docker Desktop
2. Execute: `.\setup.ps1`
3. Acesse: http://localhost:8081
4. Faça queries no mongosh

Consulte COMO_USAR.md para mais detalhes.

## 📝 Próximas Etapas

- [ ] Criar diagramas conceituais
- [ ] Documentar arquitetura no Word
- [ ] Tirar prints do MongoDB Express
- [ ] Documentar decisões de arquitetura
- [ ] Preparar apresentação

---

**Desenvolvido para:** Bootcamp Arquiteto(a) de Dados  
**Desafio:** Projeto Final - Arquitetura de Dados Escaláveis
