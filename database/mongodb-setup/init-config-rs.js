// Script para inicializar Config Server Replica Set
rs.initiate(
  {
    _id: "configrs",
    configsvr: true,
    members: [
      { _id: 0, host: "mongodb-config1:27017" },
      { _id: 1, host: "mongodb-config2:27017" },
      { _id: 2, host: "mongodb-config3:27017" }
    ]
  }
)
