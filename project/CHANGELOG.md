# 📝 Changelog

Todas as mudanças notáveis neste projeto serão documentadas neste arquivo.

O formato é baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.0.0/),
e este projeto adere ao [Versionamento Semântico](https://semver.org/lang/pt-BR/).

## [1.0.0] - 2024-12-19

### ✨ Adicionado
- Implementação completa do MongoDB Sharded Cluster
- 5 coleções NoSQL com modelagem desnormalizada
- Configuração de sharding com 2 shards
- Replicação para alta disponibilidade
- Scripts de setup automático (PowerShell e Bash)
- Docker Compose para ambiente containerizado
- MongoDB Express para interface web
- Dados de exemplo populados
- Documentação completa e detalhada
- README.md com badges e informações do autor
- Guias de uso simplificados
- Instruções técnicas detalhadas
- Arquivo .gitignore para proteção de dados sensíveis
- Licença MIT
- Guia de contribuição
- Changelog

### 🏗️ Arquitetura
- **Config Server**: 3 réplicas para metadados
- **Shard 1**: Products (2 membros) - distribuição por categoria
- **Shard 2**: Orders (2 membros) - distribuição por data
- **Mongos Router**: Ponto de entrada único
- **MongoDB Express**: Interface web de gerenciamento

### 📊 Coleções Implementadas
- `customers` - Dados dos clientes (shard key: customer_id)
- `products` - Catálogo de produtos (shard key: category)
- `orders` - Pedidos com dados embedded (shard key: order_date)
- `cart_items` - Itens no carrinho (shard key: customer_id)
- `product_reviews` - Avaliações de produtos (shard key: product_id)

### 🔧 Funcionalidades
- Setup automático com scripts PowerShell e Bash
- Configuração manual passo a passo
- Verificação de status do cluster
- Comandos de manutenção
- Logs e monitoramento
- Interface web para gerenciamento
- Queries de exemplo e testes

### 📚 Documentação
- README.md principal com badges e informações completas
- COMO_USAR.md - Guia rápido para iniciantes
- Instrucoes_Setup.md - Documentação técnica detalhada
- documento_arquitetural.md - Arquitetura e justificativas
- Resumo_Projeto.md - Resumo executivo
- CONTRIBUTING.md - Guia de contribuição
- CHANGELOG.md - Histórico de versões

### 🛡️ Segurança
- Arquivo .gitignore abrangente
- Verificação de dados sensíveis
- Configurações seguras para produção
- Documentação de boas práticas

### 🎯 Entregáveis do Desafio
- ✅ Modelagem de Dados Não-Relacional (5 coleções)
- ✅ Estrutura desnormalizada (embedded documents)
- ✅ Configuração de Sharding
- ✅ Configuração de Replicação
- ✅ Diagramas Conceituais
- ✅ Documento Arquitetural
- ✅ Implementação funcional em Docker
- ✅ Cluster Sharded com múltiplos shards
- ✅ Replica Sets configurados
- ✅ Dados de exemplo populados

---

## 🔮 Próximas Versões

### [1.1.0] - Planejado
- [ ] Adição de índices otimizados
- [ ] Métricas de performance
- [ ] Testes automatizados
- [ ] Monitoramento avançado

### [1.2.0] - Planejado
- [ ] Backup e restore automático
- [ ] Configuração de SSL/TLS
- [ ] Autenticação e autorização
- [ ] Logs estruturados

### [2.0.0] - Planejado
- [ ] API REST para o e-commerce
- [ ] Interface web completa
- [ ] Sistema de pagamentos
- [ ] Notificações em tempo real

---

## 📞 Suporte

Para dúvidas ou sugestões:
- 📧 Email: [moreira.everton16@gmail.com](mailto:moreira.everton16@gmail.com)
- 💼 LinkedIn: [everton-moreira-06151aa6](https://www.linkedin.com/in/everton-moreira-06151aa6)
- 🐙 GitHub: [EvertonMoreira16](https://github.com/EvertonMoreira16)

---

## 👨‍💻 Autor

**Everton Francisco Moreira**
- Arquiteto de Dados
- Desenvolvedor
- Especialista em MongoDB

*Desenvolvido com ❤️ para demonstrar conhecimentos em Arquitetura de Dados*
