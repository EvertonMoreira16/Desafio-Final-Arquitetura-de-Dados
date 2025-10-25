# 🚀 Scripts de Automação - Amazonas E-commerce

Este diretório contém os scripts de automação para configuração do ambiente MongoDB Sharded Cluster.

## 📁 Scripts Disponíveis

### 🪟 **Windows (PowerShell)**
- **[setup.ps1](setup.ps1)** - Script de setup automático para Windows

### 🐧 **Linux/Mac (Bash)**
- **[setup.sh](setup.sh)** - Script de setup automático para Linux/Mac

## 🎯 Como Usar

### ⚡ **Setup Automático (Recomendado)**

**Para Windows:**
```powershell
# Execute na raiz do projeto
.\scripts\setup.ps1
```

**Para Linux/Mac:**
```bash
# Execute na raiz do projeto
chmod +x scripts/setup.sh
./scripts/setup.sh
```

### 🔧 **O que os Scripts Fazem**

1. **Verificação**: Confirma se o Docker está rodando
2. **Inicialização**: Inicia todos os containers MongoDB
3. **Configuração**: Configura Config Server e Shards
4. **Sharding**: Configura distribuição de dados
5. **Dados**: Popula o banco com dados de exemplo
6. **Verificação**: Confirma que tudo está funcionando

### ⏱️ **Tempo Estimado**
- **Setup completo**: 2-3 minutos
- **Apenas containers**: 30-60 segundos

## 🛠️ **Troubleshooting**

### ❌ **Docker não está rodando**
```bash
# Verifique se o Docker Desktop está iniciado
docker ps
```

### ❌ **Portas ocupadas**
```bash
# Verifique portas em uso
netstat -an | findstr "27017\|27019\|27020\|27021\|27022\|27023\|27025\|27026\|8081"
```

### ❌ **Permissões (Linux/Mac)**
```bash
# Dê permissão de execução
chmod +x scripts/setup.sh
```

## 📚 **Documentação Relacionada**

- **[docs/COMO_USAR.md](../docs/COMO_USAR.md)** - Guia passo a passo
- **[docs/Instrucoes_Setup.md](../docs/Instrucoes_Setup.md)** - Setup manual detalhado
- **[database/docker-compose.yml](../database/docker-compose.yml)** - Configuração Docker

## 🔗 **Links Úteis**

- **[README Principal](../README.md)** - Visão geral do projeto
- **[Documentação](../docs/)** - Documentação completa
- **[Configurações do Banco](../database/)** - Docker e MongoDB

---

## 👨‍💻 Autor

**Everton Francisco Moreira**
- 📧 Email: [moreira.everton16@gmail.com](mailto:moreira.everton16@gmail.com)
- 💼 LinkedIn: [everton-moreira-06151aa6](https://www.linkedin.com/in/everton-moreira-06151aa6)
- 🐙 GitHub: [EvertonMoreira16](https://github.com/EvertonMoreira16)
