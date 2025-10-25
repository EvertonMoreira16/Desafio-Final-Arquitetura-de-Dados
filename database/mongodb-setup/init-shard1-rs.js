// Script para inicializar Shard 1 Replica Set (Products)
rs.initiate(
  {
    _id: "shard1rs",
    members: [
      { _id: 0, host: "mongodb-shard1-primary:27017" },
      { _id: 1, host: "mongodb-shard1-secondary:27017" }
    ]
  }
)
