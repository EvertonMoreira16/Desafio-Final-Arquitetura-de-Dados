// Script para inicializar Shard 2 Replica Set (Orders)
rs.initiate(
  {
    _id: "shard2rs",
    members: [
      { _id: 0, host: "mongodb-shard2-primary:27017" },
      { _id: 1, host: "mongodb-shard2-secondary:27017" }
    ]
  }
)
