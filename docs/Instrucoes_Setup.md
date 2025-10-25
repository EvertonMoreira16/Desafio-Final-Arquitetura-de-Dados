# ⚙️ Instruções de Setup - Amazonas E-commerce

> **Documentação Técnica**: Este documento fornece instruções detalhadas para configuração manual do ambiente MongoDB Sharded Cluster.

## 🎯 Visão Geral

Este documento descreve o processo completo de configuração de um **MongoDB Sharded Cluster** com:
- **Config Server**: 3 réplicas para metadados
- **Shard 1**: Products (2 membros)
- **Shard 2**: Orders (2 membros)  
- **Mongos Router**: Ponto de entrada
- **MongoDB Express**: Interface web

## ✅ Status Esperado Após Setup
- Config Server: Iniciado e configurado
- Shard 1 (Products): Configurado e replicado
- Shard 2 (Orders): Configurado e replicado
- Mongos: Funcionando na porta 27017
- MongoDB Express: Funcionando na porta 8081
- Dados populados: 3 clientes, 5 produtos, 2 pedidos

## 📋 Setup Manual Completo

### 🔧 Pré-requisitos
- Docker Desktop instalado e rodando
- Docker Compose disponível
- PowerShell (Windows) ou Bash (Linux/Mac)

### 1️⃣ **Limpar Docker (Opcional)**
```bash
# Windows (PowerShell)
docker system prune -a --volumes --force

# Linux/Mac (Bash)
docker system prune -a --volumes --force
```

### 2️⃣ **Iniciar Containers**
```bash
docker-compose -f database/docker-compose.yml up -d
```

### 3️⃣ **Aguardar Inicialização**
```bash
# Windows (PowerShell)
Start-Sleep -Seconds 30

# Linux/Mac (Bash)
sleep 30
```

### 4️⃣ **Inicializar Config Server**
```bash
# Usando script
docker exec amazonas-config1 mongosh --eval "$(cat database/mongodb-setup/init-config-rs.js)"

# Ou comando direto
docker exec amazonas-config1 mongosh --eval "rs.initiate({_id: 'configrs', configsvr: true, members: [{_id: 0, host: 'mongodb-config1:27017'}, {_id: 1, host: 'mongodb-config2:27017'}, {_id: 2, host: 'mongodb-config3:27017'}]})"
```

### 5️⃣ **Inicializar Shard 1**
```bash
# Usando script
docker exec amazonas-shard1-primary mongosh --eval "$(cat database/mongodb-setup/init-shard1-rs.js)"

# Ou comando direto
docker exec amazonas-shard1-primary mongosh --eval "rs.initiate({_id: 'shard1rs', members: [{_id: 0, host: 'mongodb-shard1-primary:27017'}, {_id: 1, host: 'mongodb-shard1-secondary:27017'}]})"
```

### 6️⃣ **Inicializar Shard 2**
```bash
# Usando script
docker exec amazonas-shard2-primary mongosh --eval "$(cat database/mongodb-setup/init-shard2-rs.js)"

# Ou comando direto
docker exec amazonas-shard2-primary mongosh --eval "rs.initiate({_id: 'shard2rs', members: [{_id: 0, host: 'mongodb-shard2-primary:27017'}, {_id: 1, host: 'mongodb-shard2-secondary:27017'}]})"
```

### 7️⃣ **Aguardar Estabilização**
```bash
# Windows (PowerShell)
Start-Sleep -Seconds 20

# Linux/Mac (Bash)
sleep 20
```

### 8️⃣ **Configurar Sharding no Mongos**
```bash
# Usando script (Recomendado)
cat database/mongodb-setup/init-sharding.js | docker exec -i DesafioFinalArquitetoDados-mongos1 mongosh

# Ou comandos individuais
docker exec DesafioFinalArquitetoDados-mongos1 mongosh --eval "sh.addShard('shard1rs/mongodb-shard1-primary:27017')"
docker exec DesafioFinalArquitetoDados-mongos1 mongosh --eval "sh.addShard('shard2rs/mongodb-shard2-primary:27017')"
docker exec DesafioFinalArquitetoDados-mongos1 mongosh --eval "sh.enableSharding('amazonas_db')"
```

### 9️⃣ **Configurar Sharding das Coleções**
```bash
# Usando script (já incluído no init-sharding.js)
# Ou comandos individuais:
docker exec DesafioFinalArquitetoDados-mongos1 mongosh --eval "sh.shardCollection('amazonas_db.products', {category: 1})"
docker exec DesafioFinalArquitetoDados-mongos1 mongosh --eval "sh.shardCollection('amazonas_db.orders', {order_date: 1})"
docker exec DesafioFinalArquitetoDados-mongos1 mongosh --eval "sh.shardCollection('amazonas_db.customers', {customer_id: 1})"
docker exec DesafioFinalArquitetoDados-mongos1 mongosh --eval "sh.shardCollection('amazonas_db.cart_items', {customer_id: 1})"
docker exec DesafioFinalArquitetoDados-mongos1 mongosh --eval "sh.shardCollection('amazonas_db.product_reviews', {product_id: 1})"
```

### 🔟 **Popular Dados de Exemplo**
```bash
# Windows (PowerShell)
Get-Content database/mongodb-setup/seed-data.js | docker exec -i DesafioFinalArquitetoDados-mongos1 mongosh

# Linux/Mac (Bash)
cat database/mongodb-setup/seed-data.js | docker exec -i DesafioFinalArquitetoDados-mongos1 mongosh
```

### 1️⃣1️⃣ **Verificar Status**
```bash
docker exec DesafioFinalArquitetoDados-mongos1 mongosh amazonas_db --eval "sh.status()"
```

## 🔍 Verificações e Testes

### 📊 **Verificar Dados Populados**
```bash
# Contar documentos em cada coleção
docker exec DesafioFinalArquitetoDados-mongos1 mongosh amazonas_db --eval "
  print('Customers: ' + db.customers.countDocuments());
  print('Products: ' + db.products.countDocuments());
  print('Orders: ' + db.orders.countDocuments());
  print('Cart Items: ' + db.cart_items.countDocuments());
  print('Reviews: ' + db.product_reviews.countDocuments());
"
```

### 🏗️ **Status do Cluster**
```bash
# Verificar status do sharding
docker exec DesafioFinalArquitetoDados-mongos1 mongosh amazonas_db --eval "sh.status()"

# Verificar configuração dos shards
docker exec DesafioFinalArquitetoDados-mongos1 mongosh --eval "sh.getBalancerState()"
```

### 🔄 **Verificar Replica Sets**
```bash
# Status do Shard 1
docker exec amazonas-shard1-primary mongosh --eval "rs.status()"

# Status do Shard 2
docker exec amazonas-shard2-primary mongosh --eval "rs.status()"

# Status do Config Server
docker exec amazonas-config1 mongosh --eval "rs.status()"
```

## 🌐 Acessos e Interfaces

### 🌐 **MongoDB Express** (Interface Web)
- **URL**: http://localhost:8081
- **Login**: `admin`
- **Senha**: `pass`

### 💻 **MongoDB Shell** (Linha de Comando)
```bash
# Conectar ao banco
docker exec -it DesafioFinalArquitetoDados-mongos1 mongosh amazonas_db

# Comandos úteis no shell
use amazonas_db
sh.status()
db.customers.find().pretty()
```

## 📊 Arquitetura Implementada

### 🔄 **Replica Sets**
- **Config Server**: 3 membros (Primary, Secondary, Secondary)
- **Shard 1**: 2 membros (Primary, Secondary)
- **Shard 2**: 2 membros (Primary, Secondary)

### 🔀 **Sharding Strategy**
| Coleção | Shard Key | Distribuição | Justificativa |
|---------|-----------|--------------|---------------|
| `products` | `category` | Shard 1 | Agrupamento por categoria |
| `orders` | `order_date` | Shard 2 | Agrupamento temporal |
| `customers` | `customer_id` | Hash | Distribuição uniforme |
| `cart_items` | `customer_id` | Hash | Relacionamento com customers |
| `product_reviews` | `product_id` | Hash | Relacionamento com products |

### 🔌 **Mapeamento de Portas**
- **27017**: Mongos Router (ponto de entrada)
- **27019-27021**: Config Servers
- **27022-27023**: Shard 1 (Products)
- **27025-27026**: Shard 2 (Orders)
- **8081**: MongoDB Express

## 🛠️ Comandos de Manutenção

### 🛑 **Gerenciamento de Containers**
```bash
# Parar todos os containers
docker-compose down

# Parar e remover volumes (CUIDADO: Apaga dados)
docker-compose down -v

# Reiniciar container específico
docker-compose restart mongos1
```

### 📋 **Logs e Monitoramento**
```bash
# Ver logs em tempo real
docker-compose logs -f mongos1

# Ver logs de todos os containers
docker-compose logs

# Ver logs específicos
docker logs DesafioFinalArquitetoDados-mongos1
docker logs amazonas-mongo-express
```

### 🔧 **Manutenção do Cluster**
```bash
# Verificar balancer
docker exec DesafioFinalArquitetoDados-mongos1 mongosh --eval "sh.getBalancerState()"

# Forçar rebalanceamento
docker exec DesafioFinalArquitetoDados-mongos1 mongosh --eval "sh.startBalancer()"

# Ver estatísticas de sharding
docker exec DesafioFinalArquitetoDados-mongos1 mongosh amazonas_db --eval "db.stats()"
```

## ✅ Checklist de Verificação

### 🏗️ **Infraestrutura**
- [x] Docker Desktop rodando
- [x] Containers iniciados
- [x] Config Server inicializado
- [x] Shard 1 inicializado
- [x] Shard 2 inicializado
- [x] Mongos configurado

### 🔀 **Sharding**
- [x] Shards adicionados ao mongos
- [x] Sharding habilitado no banco
- [x] Coleções shardadas
- [x] Shard keys configuradas

### 📊 **Dados**
- [x] Dados de exemplo populados
- [x] MongoDB Express funcionando
- [x] Queries funcionando
- [x] Sharding ativo

### 🎯 **Próximos Passos**
- [ ] Screenshots do MongoDB Express
- [ ] Documentação arquitetural
- [ ] Diagramas conceituais
- [ ] Testes de performance

---

## 👨‍💻 Autor

**Everton Francisco Moreira**
- 📧 Email: [moreira.everton16@gmail.com](mailto:moreira.everton16@gmail.com)
- 💼 LinkedIn: [everton-moreira-06151aa6](https://www.linkedin.com/in/everton-moreira-06151aa6)
- 🐙 GitHub: [EvertonMoreira16](https://github.com/EvertonMoreira16)
