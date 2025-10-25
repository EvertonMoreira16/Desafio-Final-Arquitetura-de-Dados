# 🛒 Amazonas E-commerce - Desafio Final

[![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)](https://www.docker.com/)
[![Sharding](https://img.shields.io/badge/Sharding-Enabled-green?style=for-the-badge)](https://docs.mongodb.com/manual/sharding/)
[![Replication](https://img.shields.io/badge/Replication-Enabled-blue?style=for-the-badge)](https://docs.mongodb.com/manual/replication/)

## 🎯 Sobre o Projeto

Sistema de e-commerce escalável implementado com **MongoDB Sharded Cluster** e **Replicação** para alta disponibilidade. Este projeto demonstra uma arquitetura de dados não-relacional robusta, com distribuição horizontal de dados e tolerância a falhas.

### ✨ Características Principais
- 🏗️ **Arquitetura Sharded**: Distribuição horizontal de dados
- 🔄 **Replicação**: Alta disponibilidade e tolerância a falhas  
- 📊 **5 Coleções**: Modelagem desnormalizada com documentos embedded
- 🐳 **Docker**: Ambiente containerizado e portável
- 🚀 **Setup Automático**: Scripts para inicialização rápida

## 📁 Estrutura do Projeto

```
DesafioFinalArquitetoDados/
├── 📁 docs/                    # 📚 Documentação Completa
│   ├── README.md              # Documentação principal
│   ├── COMO_USAR.md           # Guia rápido de uso
│   ├── Instrucoes_Setup.md    # Setup técnico detalhado
│   ├── documento_arquitetural.md # Arquitetura e justificativas
│   ├── Resumo_Projeto.md      # Resumo executivo
│   └── DesafioFinal.md        # Especificações do desafio
├── 📁 scripts/                 # 🚀 Scripts de Automação
│   ├── setup.ps1              # Setup automático (Windows)
│   └── setup.sh               # Setup automático (Linux/Mac)
├── 📁 database/                # 🗄️ Configurações do Banco
│   ├── docker-compose.yml     # Configuração Docker
│   └── mongodb-setup/         # Scripts de inicialização MongoDB
│       ├── init-config-rs.js  # Config Server
│       ├── init-shard1-rs.js  # Shard 1 (Products)
│       ├── init-shard2-rs.js  # Shard 2 (Orders)
│       ├── init-sharding.js   # Configuração Sharding
│       └── seed-data.js       # Dados de exemplo
├── 📁 diagrams/                # 📊 Diagramas e Imagens
│   ├── modelo_conceitual.png  # Modelo conceitual
│   ├── modelo_logico.png      # Modelo lógico
│   ├── ARQUITETURA_DIAGRAMA.txt # Diagrama de arquitetura
│   └── Documento_Arquitetural.pdf # Documento PDF
├── 📁 project/                 # 📋 Arquivos do Projeto
│   ├── CONTRIBUTING.md        # Guia de contribuição
│   ├── CHANGELOG.md           # Histórico de versões
│   └── LICENSE                # Licença MIT
└── .gitignore                 # Proteção de dados sensíveis
```

## 🚀 Início Rápido

### ⚡ Setup Automático (Recomendado)

**Para Windows (PowerShell):**
```powershell
# Clone o repositório
git clone https://github.com/EvertonMoreira16/Desafio-Final-Arquitetura-de-Dados.git
cd Desafio-Final-Arquitetura-de-Dados

# Execute o script automático
.\scripts\setup.ps1
```

**Para Linux/Mac:**
```bash
# Clone o repositório
git clone https://github.com/EvertonMoreira16/Desafio-Final-Arquitetura-de-Dados.git
cd Desafio-Final-Arquitetura-de-Dados

# Execute o script automático
chmod +x scripts/setup.sh && ./scripts/setup.sh
```

### 🔧 Setup Manual
```bash
# Iniciar containers
docker-compose -f database/docker-compose.yml up -d

# Configurar cluster (veja docs/Instrucoes_Setup.md)
```

## 📚 Documentação

### 📖 **Documentação Principal**
- **[docs/README.md](docs/README.md)** - Documentação técnica completa
- **[docs/COMO_USAR.md](docs/COMO_USAR.md)** - Guia passo a passo simplificado
- **[docs/Instrucoes_Setup.md](docs/Instrucoes_Setup.md)** - Instruções detalhadas de setup

### 🏗️ **Arquitetura e Design**
- **[docs/documento_arquitetural.md](docs/documento_arquitetural.md)** - Documentação técnica completa
- **[docs/Resumo_Projeto.md](docs/Resumo_Projeto.md)** - Resumo executivo do projeto
- **[diagrams/](diagrams/)** - Diagramas conceituais e lógicos

### 📋 **Informações do Projeto**
- **[project/CONTRIBUTING.md](project/CONTRIBUTING.md)** - Guia de contribuição
- **[project/CHANGELOG.md](project/CHANGELOG.md)** - Histórico de versões
- **[project/LICENSE](project/LICENSE)** - Licença MIT

## 🌐 Acessos

### 🌐 **MongoDB Express** (Interface Web)
Acesse: **http://localhost:8081**
- **Login**: `admin`
- **Senha**: `pass`

### 💻 **MongoDB Shell** (Linha de Comando)
```bash
docker exec -it DesafioFinalArquitetoDados-mongos1 mongosh
```

## 🏗️ Arquitetura

### 🎯 Visão Geral
O sistema implementa um **MongoDB Sharded Cluster** com 2 shards, cada um com replicação para alta disponibilidade.

### 🧩 Componentes
- **Config Server**: 3 réplicas para metadados
- **Shard 1**: Products (2 membros) - distribuição por categoria
- **Shard 2**: Orders (2 membros) - distribuição por data
- **Mongos Router**: Ponto de entrada único
- **MongoDB Express**: Interface web de gerenciamento

### 📊 Distribuição das Coleções
| Coleção | Shard Key | Distribuição | Justificativa |
|---------|-----------|--------------|---------------|
| `customers` | `customer_id` | Hash | Distribuição uniforme |
| `products` | `category` | Shard 1 | Agrupamento por categoria |
| `orders` | `order_date` | Shard 2 | Agrupamento temporal |
| `cart_items` | `customer_id` | Hash | Relacionamento com customers |
| `product_reviews` | `product_id` | Hash | Relacionamento com products |

## 🎓 Desafio Final - Arquiteto de Dados

Este projeto foi desenvolvido como parte do **Desafio Final do Bootcamp de Arquitetura de Dados**, demonstrando conhecimentos avançados em:

### ✅ Entregáveis Implementados
- 🗄️ **Modelagem NoSQL**: 5 coleções com estrutura desnormalizada
- 📦 **Documentos Embedded**: Otimização de consultas com dados relacionados
- 🔀 **Sharding**: Distribuição horizontal de dados
- 🔄 **Replicação**: Alta disponibilidade e tolerância a falhas
- 📊 **Diagramas**: Modelos conceituais e lógicos
- 📋 **Documentação**: Arquitetura e justificativas técnicas

### 🚀 Diferenciais Técnicos
- 🐳 **Containerização**: Ambiente Docker portável e reproduzível
- ⚡ **Setup Automatizado**: Scripts para inicialização rápida
- 🎯 **Sharding Inteligente**: Distribuição baseada em padrões de acesso
- 📈 **Escalabilidade**: Arquitetura preparada para crescimento
- 🔍 **Monitoramento**: Interface web para gerenciamento

## 🤝 Contribuição

Contribuições são bem-vindas! Para contribuir:

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

Veja **[project/CONTRIBUTING.md](project/CONTRIBUTING.md)** para mais detalhes.

## 📞 Suporte

Se você encontrar algum problema ou tiver dúvidas:

- 🐛 **Issues**: [Abra uma issue no GitHub](https://github.com/EvertonMoreira16/Desafio-Final-Arquitetura-de-Dados/issues)
- 💬 **Discussões**: [Participe das discussões](https://github.com/EvertonMoreira16/Desafio-Final-Arquitetura-de-Dados/discussions)

## 📄 Licença

Este projeto está sob a licença MIT. Veja **[project/LICENSE](project/LICENSE)** para mais detalhes.

---

## 👨‍💻 Autor

<div align="center">

### Everton Francisco Moreira

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/everton-moreira-06151aa6)
[![Email](https://img.shields.io/badge/Email-D14836?style=for-the-badge&logo=gmail&logoColor=white)](mailto:moreira.everton16@gmail.com)
[![GitHub](https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white)](https://github.com/EvertonMoreira16)

**Engenheiro de Dados | Arquiteto de Dados | Desenvolvedor | Especialista em Bancos de Dados SQL e NoSQL | Especialista em Negócios, Formação em Ciências Contábeis**

*Desenvolvido com ❤️ para demonstrar conhecimentos em Arquitetura de Dados*

</div>