# 🗄️ Configurações do Banco - Amazonas E-commerce

Este diretório contém todas as configurações relacionadas ao banco de dados MongoDB Sharded Cluster.

## 📁 Arquivos Disponíveis

### 🐳 **Docker**
- **[docker-compose.yml](docker-compose.yml)** - Configuração completa do cluster MongoDB

### 📜 **Scripts MongoDB**
- **[mongodb-setup/](mongodb-setup/)** - Scripts de inicialização e configuração

## 🏗️ **Estrutura do Cluster**

### 🧩 **Componentes**
- **Config Server**: 3 réplicas (portas 27019-27021)
- **Shard 1**: Products (portas 27022-27023)
- **Shard 2**: Orders (portas 27025-27026)
- **Mongos Router**: Ponto de entrada (porta 27017)
- **MongoDB Express**: Interface web (porta 8081)

### 📊 **Distribuição de Dados**
| Coleção | Shard Key | Shard |
|---------|-----------|-------|
| `products` | `category` | Shard 1 |
| `orders` | `order_date` | Shard 2 |
| `customers` | `customer_id` | Hash |
| `cart_items` | `customer_id` | Hash |
| `product_reviews` | `product_id` | Hash |

## 🚀 **Como Usar**

### ⚡ **Setup Automático**
```bash
# Execute na raiz do projeto
.\scripts\setup.ps1  # Windows
./scripts/setup.sh   # Linux/Mac
```

### 🔧 **Setup Manual**
```bash
# 1. Iniciar containers
docker-compose -f database/docker-compose.yml up -d

# 2. Configurar cluster (veja docs/Instrucoes_Setup.md)
```

## 📜 **Scripts MongoDB**

### 🔧 **Inicialização**
- **[init-config-rs.js](mongodb-setup/init-config-rs.js)** - Configura Config Server
- **[init-shard1-rs.js](mongodb-setup/init-shard1-rs.js)** - Configura Shard 1 (Products)
- **[init-shard2-rs.js](mongodb-setup/init-shard2-rs.js)** - Configura Shard 2 (Orders)

### 🔀 **Sharding**
- **[init-sharding.js](mongodb-setup/init-sharding.js)** - Configura distribuição de dados

### 📊 **Dados**
- **[seed-data.js](mongodb-setup/seed-data.js)** - Popula banco com dados de exemplo

## 🌐 **Acessos**

### 🌐 **MongoDB Express**
- **URL**: http://localhost:8081
- **Login**: `admin`
- **Senha**: `pass`

### 💻 **MongoDB Shell**
```bash
docker exec -it DesafioFinalArquitetoDados-mongos1 mongosh
```

## 🔍 **Comandos Úteis**

### 📊 **Verificar Status**
```bash
# Status dos containers
docker-compose -f database/docker-compose.yml ps

# Status do sharding
docker exec DesafioFinalArquitetoDados-mongos1 mongosh amazonas_db --eval "sh.status()"
```

### 🛑 **Gerenciamento**
```bash
# Parar containers
docker-compose -f database/docker-compose.yml down

# Parar e remover dados
docker-compose -f database/docker-compose.yml down -v
```

## 📚 **Documentação Relacionada**

- **[docs/COMO_USAR.md](../docs/COMO_USAR.md)** - Guia passo a passo
- **[docs/Instrucoes_Setup.md](../docs/Instrucoes_Setup.md)** - Setup manual detalhado
- **[scripts/](../scripts/)** - Scripts de automação

## 🔗 **Links Úteis**

- **[README Principal](../README.md)** - Visão geral do projeto
- **[Documentação](../docs/)** - Documentação completa
- **[Scripts de Setup](../scripts/)** - Automação

---

## 👨‍💻 Autor

**Everton Francisco Moreira**
- 📧 Email: [moreira.everton16@gmail.com](mailto:moreira.everton16@gmail.com)
- 💼 LinkedIn: [everton-moreira-06151aa6](https://www.linkedin.com/in/everton-moreira-06151aa6)
- 🐙 GitHub: [EvertonMoreira16](https://github.com/EvertonMoreira16)
