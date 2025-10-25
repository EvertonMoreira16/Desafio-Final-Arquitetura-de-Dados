// Script para configurar Sharding no Mongos
// Execute este script no mongos router

// Habilitar sharding no banco de dados
sh.enableSharding("amazonas_db");

// Adicionar shards ao cluster
sh.addShard("shard1rs/mongodb-shard1-primary:27017");
sh.addShard("shard2rs/mongodb-shard2-primary:27017");

// Configurar sharding para a coleção 'products' (Shard por category)
sh.shardCollection("amazonas_db.products", { category: 1 });

// Configurar sharding para a coleção 'orders' (Shard por order_date)
sh.shardCollection("amazonas_db.orders", { order_date: 1 });

// Configurar sharding para a coleção 'customers' (Shard por customer_id)
sh.shardCollection("amazonas_db.customers", { customer_id: 1 });

// Configurar sharding para a coleção 'cart_items' (Shard por customer_id)
sh.shardCollection("amazonas_db.cart_items", { customer_id: 1 });

// Configurar sharding para a coleção 'product_reviews' (Shard por product_id)
sh.shardCollection("amazonas_db.product_reviews", { product_id: 1 });

print("Sharding configuration completed successfully!");
