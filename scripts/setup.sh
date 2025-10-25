#!/bin/bash

# Script de inicialização automática - Amazonas E-commerce
# Execute: ./setup.sh

echo "========================================="
echo "Amazonas E-commerce - Setup"
echo "========================================="
echo ""

# Verificar se Docker está rodando
echo "[1/7] Verificando Docker..."
if ! docker ps > /dev/null 2>&1; then
    echo "ERRO: Docker não está rodando. Por favor, inicie o Docker."
    exit 1
fi
echo "Docker está rodando!"
echo ""

# Iniciar containers
echo "[2/7] Iniciando containers..."
docker-compose -f database/docker-compose.yml up -d
sleep 5
echo "Containers iniciados!"
echo ""

# Aguardar inicialização
echo "[3/7] Aguardando inicialização (30 segundos)..."
sleep 30
echo ""

# Configurar Config Server
echo "[4/7] Configurando Config Server..."
docker exec -it DesafioFinalArquitetoDados-config1 mongosh --eval "$(cat database/mongodb-setup/init-config-rs.js)" > /dev/null 2>&1
sleep 10
echo "Config Server configurado!"
echo ""

# Configurar Shard 1
echo "[5/7] Configurando Shard 1 (Products)..."
docker exec -it DesafioFinalArquitetoDados-shard1-primary mongosh --eval "$(cat database/mongodb-setup/init-shard1-rs.js)" > /dev/null 2>&1
sleep 5
echo "Shard 1 configurado!"
echo ""

# Configurar Shard 2
echo "[6/7] Configurando Shard 2 (Orders)..."
docker exec -it DesafioFinalArquitetoDados-shard2-primary mongosh --eval "$(cat database/mongodb-setup/init-shard2-rs.js)" > /dev/null 2>&1
sleep 5
echo "Shard 2 configurado!"
echo ""

# Configurar Sharding
echo "[7/7] Configurando Sharding..."
cat database/mongodb-setup/init-sharding.js | docker exec -i DesafioFinalArquitetoDados-mongos1 mongosh > /dev/null 2>&1
sleep 5
echo "Sharding configurado!"
echo ""

# Popular banco
echo "[BONUS] Populando banco com dados de exemplo..."
cat database/mongodb-setup/seed-data.js | docker exec -i DesafioFinalArquitetoDados-mongos1 mongosh > /dev/null 2>&1
echo "Banco populado!"
echo ""

# Finalização
echo "========================================="
echo "Setup concluído com sucesso!"
echo "========================================="
echo ""
echo "Acesse:"
echo "  - MongoDB Express: http://localhost:8081"
echo "  - MongoDB Shell: docker exec -it DesafioFinalArquitetoDados-mongos1 mongosh"
echo ""
echo "Pressione Enter para continuar..."
read
