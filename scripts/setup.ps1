# Script de inicialização automática - Amazonas E-commerce
# Execute: .\setup.ps1

Write-Host "=========================================" -ForegroundColor Cyan
Write-Host "Amazonas E-commerce - Setup" -ForegroundColor Cyan
Write-Host "=========================================" -ForegroundColor Cyan
Write-Host ""

# Verificar se Docker está rodando
Write-Host "[1/7] Verificando Docker..." -ForegroundColor Yellow
try {
    docker ps | Out-Null
    Write-Host "Docker está rodando!" -ForegroundColor Green
} catch {
    Write-Host "ERRO: Docker não está rodando. Por favor, inicie o Docker Desktop." -ForegroundColor Red
    exit 1
}
Write-Host ""

# Iniciar containers
Write-Host "[2/7] Iniciando containers..." -ForegroundColor Yellow
docker-compose -f database/docker-compose.yml up -d
Start-Sleep -Seconds 5
Write-Host "Containers iniciados!" -ForegroundColor Green
Write-Host ""

# Aguardar inicialização
Write-Host "[3/7] Aguardando inicialização (30 segundos)..." -ForegroundColor Yellow
Start-Sleep -Seconds 30
Write-Host ""

# Configurar Config Server
Write-Host "[4/7] Configurando Config Server..." -ForegroundColor Yellow
docker exec -it DesafioFinalArquitetoDados-config1 mongosh --eval "$(Get-Content database/mongodb-setup/init-config-rs.js | Out-String)" 2>$null
Start-Sleep -Seconds 10
Write-Host "Config Server configurado!" -ForegroundColor Green
Write-Host ""

# Configurar Shard 1
Write-Host "[5/7] Configurando Shard 1 (Products)..." -ForegroundColor Yellow
docker exec -it DesafioFinalArquitetoDados-shard1-primary mongosh --eval "$(Get-Content database/mongodb-setup/init-shard1-rs.js | Out-String)" 2>$null
Start-Sleep -Seconds 5
Write-Host "Shard 1 configurado!" -ForegroundColor Green
Write-Host ""

# Configurar Shard 2
Write-Host "[6/7] Configurando Shard 2 (Orders)..." -ForegroundColor Yellow
docker exec -it DesafioFinalArquitetoDados-shard2-primary mongosh --eval "$(Get-Content database/mongodb-setup/init-shard2-rs.js | Out-String)" 2>$null
Start-Sleep -Seconds 5
Write-Host "Shard 2 configurado!" -ForegroundColor Green
Write-Host ""

# Configurar Sharding
Write-Host "[7/7] Configurando Sharding..." -ForegroundColor Yellow
Get-Content database/mongodb-setup/init-sharding.js | docker exec -i DesafioFinalArquitetoDados-mongos1 mongosh 2>$null
Start-Sleep -Seconds 5
Write-Host "Sharding configurado!" -ForegroundColor Green
Write-Host ""

# Popular banco
Write-Host "[BONUS] Populando banco com dados de exemplo..." -ForegroundColor Yellow
Get-Content database/mongodb-setup/seed-data.js | docker exec -i DesafioFinalArquitetoDados-mongos1 mongosh 2>$null
Write-Host "Banco populado!" -ForegroundColor Green
Write-Host ""

# Finalização
Write-Host "=========================================" -ForegroundColor Cyan
Write-Host "Setup concluído com sucesso!" -ForegroundColor Green
Write-Host "=========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Acesse:" -ForegroundColor Yellow
Write-Host "  - MongoDB Express: http://localhost:8081" -ForegroundColor White
Write-Host "  - MongoDB Shell: docker exec -it DesafioFinalArquitetoDados-mongos1 mongosh" -ForegroundColor White
Write-Host ""
Write-Host "Pressione qualquer tecla para continuar..." -ForegroundColor Gray
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
