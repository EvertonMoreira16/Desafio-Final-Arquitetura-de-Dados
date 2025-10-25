# Documento Arquitetural de Dados
## Sistema E-commerce Amazonas

**Bootcamp:** Arquiteto(a) de Dados  
**Módulo:** Desafio Final  
**Projeto:** E-commerce Amazonas  
**Data:** Outubro 2025

---

## 1. Introdução e Objetivos

### 1.1 Contexto do Projeto

A loja "Amazonas" busca expandir sua atuação para o mercado digital, oferecendo uma vasta gama de produtos (eletrônicos, vestuário, utensílios domésticos e livros) através de uma plataforma de e-commerce robusta. O objetivo é se tornar a maior loja de comércio eletrônico do Brasil, capaz de atender milhões de clientes com alta performance e disponibilidade.

### 1.2 Objetivos Principais

- Criar uma estrutura de dados não-relacional escalável e flexível
- Garantir alta performance e disponibilidade do sistema
- Suportar crescimento rápido e exponencial de clientes e transações
- Implementar estratégias de escalabilidade horizontal (sharding) e replicação
- Garantir elasticidade no uso de hardware

### 1.3 Tecnologias Utilizadas

- **Banco de Dados:** MongoDB 7.0
- **Orquestração:** Docker & Docker Compose
- **Interface Web:** MongoDB Express
- **Modelagem:** Hackolade (recomendado)
- **Arquitetura:** Sharded Cluster com Replica Sets

---

## 2. Arquitetura da Solução

### 2.1 Visão Geral da Arquitetura

A arquitetura proposta utiliza um **MongoDB Sharded Cluster** composto por:

- **3 Config Servers:** Armazenam metadados de sharding
- **2 Shards:** Cada um com Replica Set de 2 membros (Primary + Secondary)
- **1 Mongos Router:** Roteador de queries e ponto de entrada único
- **MongoDB Express:** Interface web para gerenciamento

### 2.2 Componentes da Arquitetura

```
┌─────────────────────────────────────────────────────────────┐
│                      MONGOS ROUTER                           │
│                   (Query Router)                             │
│                      Port: 27017                             │
└──────────────────────┬──────────────────────────────────────┘
                       │
        ┌──────────────┴──────────────┐
        │                             │
┌───────▼────────┐          ┌─────────▼────────────┐
│ CONFIG SERVER  │          │                      │
│   REPLICA SET  │          │                      │
│                │          │                      │
│ ┌───────────┐  │          │                      │
│ │  Config 1 │  │          │                      │
│ │  Config 2 │  │          │                      │
│ │  Config 3 │  │          │                      │
│ └───────────┘  │          │                      │
└────────────────┘          │                      │
                            │                      │
┌───────────────────────────┘                      │
│                                                 │
│  ┌─────────────┐                   ┌────────────▼─────┐
│  │  SHARD 1    │                   │   SHARD 2        │
│  │ (Products)  │                   │   (Orders)       │
│  │             │                   │                  │
│  │ REPLICA SET │                   │  REPLICA SET     │
│  │  Primary    │                   │  Primary         │
│  │  Secondary  │                   │  Secondary       │
│  └─────────────┘                   └──────────────────┘
```

### 2.3 Estratégia de Replicação

Cada shard possui um **Replica Set** com 2 membros:

- **Primary:** Aceita escritas e leituras
- **Secondary:** Réplica do Primary, usado para leituras distribuídas

**Benefícios:**
- Alta disponibilidade (failover automático)
- Suporte a leituras distribuídas
- Backup automático
- Load balancing de leituras

### 2.4 Estratégia de Sharding

**Shard 1 (Products):**
- Responsável por: coleção `products`
- Shard Key: `category`
- Justificativa: Produtos são consultados principalmente por categoria

**Shard 2 (Orders):**
- Responsável por: coleção `orders`
- Shard Key: `order_date`
- Justificativa: Pedidos são consultados frequentemente por período

**Collections Distribuídas:**
- `customers`: Shard Key `customer_id`
- `cart_items`: Shard Key `customer_id`
- `product_reviews`: Shard Key `product_id`

---

## 3. Modelagem de Dados

### 3.1 Visão Geral das Coleções

Foram projetadas **5 coleções principais**:

1. **customers** - Informações dos clientes
2. **products** - Catálogo de produtos
3. **orders** - Pedidos realizados (desnormalizada)
4. **cart_items** - Itens no carrinho de compras
5. **product_reviews** - Avaliações de produtos

### 3.2 Detalhamento das Coleções

#### 3.2.1 Coleção: customers

**Estrutura:**
```json
{
  "_id": ObjectId,
  "customer_id": "CUST001",
  "name": "João Silva",
  "email": "joao.silva@email.com",
  "phone": "+55 11 98765-4321",
  "address": {
    "street": "Rua das Flores, 123",
    "city": "São Paulo",
    "state": "SP",
    "zip_code": "01234-567"
  },
  "registration_date": ISODate("2024-01-15"),
  "preferences": ["electronics", "books"],
  "status": "active"
}
```

**Justificativa:**
- Dados de cliente em único documento (desnormalização)
- Endereço embedded para evitar joins
- Campo `preferences` como array para categorias de interesse

**Shard Key:** `customer_id`

#### 3.2.2 Coleção: products

**Estrutura:**
```json
{
  "_id": ObjectId,
  "product_id": "PROD001",
  "name": "Notebook Dell Inspiron 15",
  "description": "Notebook com 8GB RAM, 256GB SSD",
  "price": 3499.99,
  "category": "Electronics",
  "brand": "Dell",
  "stock_quantity": 25,
  "attributes": {
    "processor": "Intel i5-1135G7",
    "ram": "8GB",
    "storage": "256GB SSD",
    "screen": "15.6 inches"
  },
  "image_url": "https://example.com/images/prod001.jpg",
  "created_at": ISODate("2024-01-01")
}
```

**Justificativa:**
- Atributos variáveis em documento aninhado
- Categoria como shard key para distribuir por tipo
- Dados completos em um único documento

**Shard Key:** `category`

#### 3.2.3 Coleção: orders (⭐ Desnormalizada)

**Estrutura:**
```json
{
  "_id": ObjectId,
  "order_id": "ORD001",
  "customer_id": "CUST001",
  "customer_info": {
    "name": "João Silva",
    "email": "joao.silva@email.com"
  },
  "items": [
    {
      "product_id": "PROD001",
      "name": "Notebook Dell Inspiron 15",
      "quantity": 1,
      "unit_price": 3499.99,
      "total": 3499.99
    }
  ],
  "subtotal": 3499.99,
  "shipping_cost": 50.00,
  "total": 3549.99,
  "status": "completed",
  "order_date": ISODate("2024-03-15"),
  "shipping_address": {
    "street": "Rua das Flores, 123",
    "city": "São Paulo",
    "state": "SP",
    "zip_code": "01234-567"
  },
  "payment_status": "paid"
}
```

**Desnormalização:**
- **customer_info:** Dados do cliente embedded (evita join)
- **items:** Array de produtos com preços fixos (histórico preservado)
- **shipping_address:** Endereço copiado (mantém integridade histórica)

**Justificativa:**
- Evita múltiplos joins para consultar pedido completo
- Dados históricos preservados (preços, endereços)
- Atualizações atômicas em todos os dados relacionados

**Shard Key:** `order_date`

#### 3.2.4 Coleção: cart_items

**Estrutura:**
```json
{
  "_id": ObjectId,
  "cart_id": "CART001",
  "customer_id": "CUST003",
  "product_id": "PROD004",
  "product_info": {
    "name": "Smartphone Samsung Galaxy S23",
    "price": 3999.99,
    "image_url": "https://example.com/images/prod004.jpg"
  },
  "quantity": 1,
  "unit_price": 3999.99,
  "total_price": 3999.99,
  "added_at": ISODate("2024-04-10")
}
```

**Justificativa:**
- Informações básicas do produto embedded
- Evita joins para exibir carrinho
- Dados relacionados agrupados no mesmo shard

**Shard Key:** `customer_id`

#### 3.2.5 Coleção: product_reviews

**Estrutura:**
```json
{
  "_id": ObjectId,
  "review_id": "REV001",
  "product_id": "PROD001",
  "customer_id": "CUST001",
  "customer_name": "João Silva",
  "rating": 5,
  "comment": "Excelente notebook!",
  "review_date": ISODate("2024-04-01"),
  "helpful_count": 12,
  "verified_purchase": true
}
```

**Justificativa:**
- Nome do cliente embedded (evita join)
- Avaliações agrupadas por produto no mesmo shard
- Dados para exibição completa em um único documento

**Shard Key:** `product_id`

---

## 4. Escalabilidade

### 4.1 Crescimento de Dados

**Estratégias Implementadas:**

1. **Sharding Horizontal:**
   - Partições distribuídas entre shards
   - Capacidade de adicionar novos shards dinamicamente
   - Distribuição proporcional da carga

2. **Particionamento Temporal:**
   - Pedidos antigos (>12 meses) podem ser arquivados
   - Separação de dados quentes e frios

3. **Indexação Estratégica:**
   - Índices em campos de consulta frequente
   - Índices compostos para queries complexas

### 4.2 Alta Concorrência

**Estratégias Implementadas:**

1. **Read Preference:**
   - Leituras distribuídas entre Primary e Secondary
   - Redução de carga no Primary
   - Distribuição geográfica possível

2. **Write Concern:**
   - Configurações de consistência
   - Balanceamento entre performance e durabilidade

3. **Connection Pooling:**
   - Reutilização de conexões
   - Redução de overhead de conexão

4. **Caching (Futuro):**
   - Redis ou Memcached para dados frequentes
   - Redução de carga no banco

### 4.3 Alta Disponibilidade

**Replicação:**
- Cada shard com Replica Set de 2 membros
- Failover automático em caso de falha do Primary
- Tolerância a falhas sem downtime

**Config Server:**
- 3 réplicas para alta disponibilidade de metadados
- Essencial para operação do cluster fragmentado

---

## 5. Implementação

### 5.1 Infraestrutura Implementada

**Containers Docker:**
- 3 Config Servers (portas 27019-27021)
- Shard 1: 2 membros (portas 27022-27023)
- Shard 2: 2 membros (portas 27025-27026)
- Mongos Router (porta 27017)
- MongoDB Express (porta 8081)

**Total:** 10 containers em execução

### 5.2 Dados de Exemplo

População inicial do banco:
- **3 clientes** com perfis variados
- **5 produtos** em diferentes categorias
- **2 pedidos** completos com itens e dados embedded
- **2 itens no carrinho** de compras
- **2 avaliações** de produtos

### 5.3 Verificação da Configuração

**Status do Cluster:**
```bash
# Verificar shards
sh.status()

# Ver estatísticas
db.customers.stats()
db.products.stats()
db.orders.stats()
```

**Resultados:**
- Cluster funcionando
- Sharding ativo em todas as coleções
- Replica Sets configurados
- Dados distribuídos entre shards

---

## 6. Vantagens da Arquitetura Proposta

### 6.1 Escalabilidade Horizontal

- Adição de shards sem downtime
- Distribuição automática de dados
- Suporte a crescimento ilimitado

### 6.2 Performance

- Consultas paralelas entre shards
- Sem necessidade de joins
- Dados relacionados agrupados

### 6.3 Flexibilidade

- Esquema flexível (NoSQL)
- Fácil adicionar novos campos
- Suporte a estruturas variáveis

### 6.4 Alta Disponibilidade

- Replicação automática
- Failover transparente
- Backup contínuo

---

## 7. Práticas de Design NoSQL

### 7.1 Desnormalização

- Dados relacionados embedded
- Evita joins custosos
- Consultas mais rápidas

### 7.2 Embedded Documents

- Relacionamentos 1:1 incorporados
- Arrays para relacionamentos 1:N
- Documentos auto-contidos

### 7.3 Shard Key Selection

- Campos com alta cardinalidade
- Distribuição uniforme
- Baseado em padrões de acesso

### 7.4 Data Modeling for Query Performance

- Design baseado em consultas
- Antecipação de queries comuns
- Dados pré-agregados quando necessário

---

## 8. Implementação na Nuvem (Atlas)

### 8.1 MongoDB Atlas

**Vantagens:**
- Gerenciamento automático do cluster
- Escalabilidade automática
- Backups automáticos
- Monitoramento integrado

**Configuração Sugerida:**
- Cluster tier: M10 ou superior
- Sharding habilitado
- Replica Sets: 3 membros por shard
- Regiões múltiplas para alta disponibilidade

### 8.2 DynamoDB (Alternativa)

**Vantagens:**
- Serviço gerenciado pela AWS
- Escalabilidade automática
- Latência baixa garantida
- Integração com serviços AWS

**Considerações:**
- Requer redesign para modelo chave-valor
- Sem suporte nativo a arrays
- Particionamento automático por chave

---

## 9. Monitoramento e Manutenção

### 9.1 Métricas Importantes

- Tamanho dos chunks por shard
- Distribuição de dados
- Latência de queries
- Throughput de operações

### 9.2 Balanceamento

- Balancer automático do MongoDB
- Migração de chunks entre shards
- Manutenção da distribuição uniforme

### 9.3 Backup e Restore

- Backups incrementais
- Point-in-time recovery
- Snapshot de volumes

---

## 10. Conclusão

### 10.1 Resumo da Solução

A arquitetura proposta implementa um **MongoDB Sharded Cluster** com:

- **5 coleções** modeladas seguindo práticas NoSQL
- **Desnormalização** para performance
- **Sharding** para escalabilidade horizontal
- **Replicação** para alta disponibilidade
- **Infraestrutura** funcional em Docker

### 10.2 Benefícios Alcançados

✅ Escalabilidade horizontal ilimitada  
✅ Alta performance em consultas  
✅ Alta disponibilidade com failover automático  
✅ Flexibilidade no esquema de dados  
✅ Suporte ao crescimento rápido do e-commerce  

### 10.3 Próximos Passos

1. Monitorar performance e ajustar índices
2. Implementar cache (Redis) para dados frequentes
3. Configurar backups automatizados
4. Implementar alertas e monitoramento
5. Considerar migração para MongoDB Atlas em produção

---

## Apêndice A: Comandos Úteis

### Verificar Status do Sharding
```bash
docker exec amazonas-mongos1 mongosh amazonas_db --eval "sh.status()"
```

### Consultar Dados
```bash
docker exec amazonas-mongos1 mongosh amazonas_db --eval "db.products.find({category: 'Electronics'})"
```

### Verificar Replica Set
```bash
docker exec amazonas-shard1-primary mongosh --eval "rs.status()"
```

### Acessar MongoDB Express
http://localhost:8081 (admin/pass)

---

**Documento elaborado para:** Bootcamp Arquiteto(a) de Dados  
**Autor:** Everton Francisco Moreira
**Data:** 25 de outubro de 2025
