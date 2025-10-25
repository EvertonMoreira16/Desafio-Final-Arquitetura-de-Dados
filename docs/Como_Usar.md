# 🚀 Como Usar - Amazonas E-commerce

> **Guia Rápido**: Este documento fornece instruções simples para executar o projeto em poucos minutos.

## ⚡ Setup Rápido (2-3 minutos)

### 📋 Pré-requisitos
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) instalado e rodando
- PowerShell (Windows) ou Terminal (Linux/Mac)

### 🎯 Passo a Passo

#### 1️⃣ **Clone o Repositório**
```bash
git clone https://github.com/EvertonMoreira16/Desafio-Final-Arquitetura-de-Dados.git
cd Desafio-Final-Arquitetura-de-Dados
```

#### 2️⃣ **Execute o Script Automático**
```powershell
# Windows (PowerShell)
.\scripts\setup.ps1

# Linux/Mac (Bash)
chmod +x scripts/setup.sh && ./scripts/setup.sh
```

> ⏱️ **Tempo estimado**: 2-3 minutos

#### 3️⃣ **Aguarde a Conclusão**
O script irá:
- ✅ Verificar se o Docker está rodando
- ✅ Iniciar todos os containers MongoDB
- ✅ Configurar replicas e sharding
- ✅ Popular o banco com dados de exemplo

#### 4️⃣ **Acesse as Ferramentas**

##### 🌐 **MongoDB Express** (Interface Web)
Abra seu navegador e acesse:
```
http://localhost:8081
```
- **Login**: `admin`
- **Senha**: `pass`

##### 💻 **MongoDB Shell** (Linha de Comando)
```bash
docker exec -it DesafioFinalArquitetoDados-mongos1 mongosh
```

#### 5️⃣ **Teste o Banco de Dados**

No MongoDB Shell, execute:

```javascript
// Conectar ao banco
use amazonas_db

// Verificar status do sharding
sh.status()

// Verificar quantidade de dados
db.customers.countDocuments()    // 3 clientes
db.products.countDocuments()     // 5 produtos
db.orders.countDocuments()       // 2 pedidos

// Ver dados de exemplo
db.customers.find().pretty()
db.products.find({ category: "Electronics" }).pretty()
```

## 🔍 Comandos Úteis

### 📊 **Verificar Status**
```bash
# Status dos containers
docker-compose ps

# Logs em tempo real
docker-compose logs -f mongos1
```

### 🛑 **Gerenciamento**
```bash
# Parar todos os containers
docker-compose down

# Parar e remover dados (CUIDADO!)
docker-compose down -v

# Reiniciar container específico
docker-compose restart mongos1
```

## 📊 O Que Foi Implementado

### ✅ **5 Coleções NoSQL**
- `customers` - Dados dos clientes
- `products` - Catálogo de produtos
- `orders` - Pedidos (com dados embedded)
- `cart_items` - Itens no carrinho
- `product_reviews` - Avaliações de produtos

### ✅ **Sharding Inteligente**
- **Shard 1**: Products (distribuição por categoria)
- **Shard 2**: Orders (distribuição por data)

### ✅ **Replicação para Alta Disponibilidade**
- Cada shard tem 2 membros (Primary + Secondary)
- Config Server com 3 réplicas

### ✅ **Dados de Exemplo Populados**
- 3 clientes
- 5 produtos
- 2 pedidos
- 2 itens no carrinho
- 2 avaliações

## 🎯 Próximos Passos

1. 🌐 **Explore o MongoDB Express** - Navegue pelos dados
2. 📊 **Analise a Arquitetura** - Veja como os dados estão distribuídos
3. 🔍 **Execute Queries** - Teste consultas no MongoDB Shell
4. 📚 **Leia a Documentação** - Consulte os outros arquivos do projeto

## ❓ Solução de Problemas

### 🐳 **Docker não inicia**
- Verifique se o Docker Desktop está instalado e rodando
- Reinicie o computador se necessário

### 🚫 **Containers não iniciam**
- Verifique se as portas estão livres: `27017`, `27019-27027`, `8081`
- Execute: `docker-compose down` e depois `docker-compose up -d`

### ⚠️ **Script dá erro**
- Execute manualmente os comandos do [README.md](README.md)
- Verifique os logs: `docker-compose logs`

### 🔧 **Problemas de Permissão (Linux/Mac)**
```bash
# Dar permissão de execução
chmod +x scripts/setup.sh
```

## 📞 Suporte

- 📖 **Documentação Completa**: [README.md](README.md)
- ⚙️ **Setup Detalhado**: [Instrucoes_Setup.md](Instrucoes_Setup.md)
- 🏗️ **Arquitetura**: [documento_arquitetural.md](documento_arquitetural.md)

---

## 👨‍💻 Autor

**Everton Francisco Moreira**
- 📧 Email: [moreira.everton16@gmail.com](mailto:moreira.everton16@gmail.com)
- 💼 LinkedIn: [everton-moreira-06151aa6](https://www.linkedin.com/in/everton-moreira-06151aa6)
- 🐙 GitHub: [EvertonMoreira16](https://github.com/EvertonMoreira16)
