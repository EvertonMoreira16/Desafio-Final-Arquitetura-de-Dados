# 🤝 Guia de Contribuição

Obrigado por considerar contribuir com o projeto **Amazonas E-commerce**! Este documento fornece diretrizes para contribuições.

## 🚀 Como Contribuir

### 1. Fork o Projeto
1. Acesse o [repositório](https://github.com/EvertonMoreira16/Desafio-Final-Arquitetura-de-Dados)
2. Clique no botão "Fork" no canto superior direito
3. Clone seu fork localmente:
```bash
git clone https://github.com/SEU_USUARIO/Desafio-Final-Arquitetura-de-Dados.git
cd Desafio-Final-Arquitetura-de-Dados
```

### 2. Crie uma Branch
```bash
git checkout -b feature/nova-funcionalidade
# ou
git checkout -b fix/correcao-bug
```

### 3. Faça suas Alterações
- Mantenha o código limpo e bem documentado
- Siga as convenções existentes
- Teste suas alterações localmente

### 4. Commit suas Mudanças
```bash
git add .
git commit -m "feat: adiciona nova funcionalidade X"
```

**Convenções de Commit:**
- `feat:` nova funcionalidade
- `fix:` correção de bug
- `docs:` alterações na documentação
- `style:` formatação, sem mudança de código
- `refactor:` refatoração de código
- `test:` adição de testes

### 5. Push para seu Fork
```bash
git push origin feature/nova-funcionalidade
```

### 6. Abra um Pull Request
1. Vá para o repositório original
2. Clique em "New Pull Request"
3. Descreva suas alterações claramente
4. Aguarde a revisão

## 📋 Diretrizes

### 🎯 Tipos de Contribuição
- **Bug Fixes**: Correções de problemas existentes
- **Features**: Novas funcionalidades
- **Documentação**: Melhorias na documentação
- **Testes**: Adição de testes
- **Performance**: Otimizações

### 📝 Padrões de Código
- Use nomes descritivos para variáveis e funções
- Comente código complexo
- Mantenha consistência com o estilo existente
- Teste suas alterações

### 📚 Documentação
- Atualize a documentação quando necessário
- Use markdown para formatação
- Inclua exemplos quando apropriado
- Mantenha links funcionando

## 🐛 Reportando Bugs

### Antes de Reportar
1. Verifique se o bug já foi reportado
2. Teste com a versão mais recente
3. Tente reproduzir o problema

### Como Reportar
1. Use o template de issue
2. Inclua informações do ambiente:
   - Sistema operacional
   - Versão do Docker
   - Versão do MongoDB
3. Descreva os passos para reproduzir
4. Inclua logs de erro se disponíveis

## 💡 Sugerindo Melhorias

### Antes de Sugerir
1. Verifique se a melhoria já foi sugerida
2. Considere o escopo do projeto
3. Pense na implementação

### Como Sugerir
1. Use o template de feature request
2. Descreva o problema que resolve
3. Explique a solução proposta
4. Considere alternativas

## 🧪 Testando

### Ambiente de Teste
```bash
# Clone o repositório
git clone https://github.com/EvertonMoreira16/Desafio-Final-Arquitetura-de-Dados.git
cd Desafio-Final-Arquitetura-de-Dados

# Execute o setup
./setup.sh  # Linux/Mac
# ou
.\setup.ps1  # Windows

# Teste as funcionalidades
docker exec -it amazonas-mongos1 mongosh amazonas_db
```

### Verificações
- [ ] Containers iniciam corretamente
- [ ] Sharding está funcionando
- [ ] Dados são populados
- [ ] MongoDB Express acessível
- [ ] Queries funcionam

## 📞 Suporte

### Canais de Comunicação
- **Issues**: Para bugs e feature requests
- **Discussions**: Para dúvidas e discussões
- **Email**: moreira.everton16@gmail.com

### Resposta
- Issues são respondidas em até 48h
- Pull requests são revisados em até 72h
- Discussões são monitoradas regularmente

## 📄 Licença

Ao contribuir, você concorda que suas contribuições serão licenciadas sob a [Licença MIT](LICENSE).

## 🙏 Reconhecimento

Contribuidores serão reconhecidos no README.md e em releases.

---

## 👨‍💻 Mantenedor

**Everton Francisco Moreira**
- 📧 Email: [moreira.everton16@gmail.com](mailto:moreira.everton16@gmail.com)
- 💼 LinkedIn: [everton-moreira-06151aa6](https://www.linkedin.com/in/everton-moreira-06151aa6)
- 🐙 GitHub: [EvertonMoreira16](https://github.com/EvertonMoreira16)

*Obrigado por contribuir! 🚀*
