// Script para popular o banco de dados com dados de exemplo
// Execute no mongos router

use amazonas_db;

// 1. CUSTOMERS
db.customers.insertMany([
  {
    customer_id: "CUST001",
    name: "João Silva",
    email: "joao.silva@email.com",
    phone: "+55 11 98765-4321",
    address: {
      street: "Rua das Flores, 123",
      city: "São Paulo",
      state: "SP",
      zip_code: "01234-567"
    },
    registration_date: new Date("2024-01-15"),
    preferences: ["electronics", "books"],
    status: "active"
  },
  {
    customer_id: "CUST002",
    name: "Maria Santos",
    email: "maria.santos@email.com",
    phone: "+55 21 99876-5432",
    address: {
      street: "Av. Atlântica, 456",
      city: "Rio de Janeiro",
      state: "RJ",
      zip_code: "22021-000"
    },
    registration_date: new Date("2024-02-20"),
    preferences: ["clothing", "home"],
    status: "active"
  },
  {
    customer_id: "CUST003",
    name: "Pedro Costa",
    email: "pedro.costa@email.com",
    phone: "+55 85 98765-1234",
    address: {
      street: "Rua Principal, 789",
      city: "Fortaleza",
      state: "CE",
      zip_code: "60000-000"
    },
    registration_date: new Date("2024-03-10"),
    preferences: ["electronics"],
    status: "active"
  }
]);

// 2. PRODUCTS
db.products.insertMany([
  {
    product_id: "PROD001",
    name: "Notebook Dell Inspiron 15",
    description: "Notebook com 8GB RAM, 256GB SSD, Intel i5",
    price: 3499.99,
    category: "Electronics",
    brand: "Dell",
    stock_quantity: 25,
    attributes: {
      processor: "Intel i5-1135G7",
      ram: "8GB",
      storage: "256GB SSD",
      screen: "15.6 inches"
    },
    image_url: "https://example.com/images/prod001.jpg",
    created_at: new Date("2024-01-01")
  },
  {
    product_id: "PROD002",
    name: "Camiseta Nike Dri-FIT",
    description: "Camiseta esportiva Dry-Fit tecnologia",
    price: 129.99,
    category: "Clothing",
    brand: "Nike",
    stock_quantity: 100,
    attributes: {
      material: "Poliester",
      sizes: ["P", "M", "G", "GG"],
      color: "Preto"
    },
    image_url: "https://example.com/images/prod002.jpg",
    created_at: new Date("2024-01-05")
  },
  {
    product_id: "PROD003",
    name: "Livro: Clean Code",
    description: "Código Limpo: Habilidades Práticas do Agile Software",
    price: 89.90,
    category: "Books",
    brand: "Alta Books",
    stock_quantity: 50,
    attributes: {
      author: "Robert C. Martin",
      publisher: "Alta Books",
      pages: 464,
      language: "Português"
    },
    image_url: "https://example.com/images/prod003.jpg",
    created_at: new Date("2024-01-10")
  },
  {
    product_id: "PROD004",
    name: "Smartphone Samsung Galaxy S23",
    description: "Smartphone 256GB, 8GB RAM, Câmera Tripla",
    price: 3999.99,
    category: "Electronics",
    brand: "Samsung",
    stock_quantity: 30,
    attributes: {
      storage: "256GB",
      ram: "8GB",
      screen: "6.1 inches",
      camera: "Tripla 50MP"
    },
    image_url: "https://example.com/images/prod004.jpg",
    created_at: new Date("2024-01-15")
  },
  {
    product_id: "PROD005",
    name: "Jogo de Panelas Tramontina",
    description: "Jogo de panelas antiaderente, 5 peças",
    price: 299.90,
    category: "Home",
    brand: "Tramontina",
    stock_quantity: 40,
    attributes: {
      material: "Alumínio",
      pieces: 5,
      coating: "Antiaderente"
    },
    image_url: "https://example.com/images/prod005.jpg",
    created_at: new Date("2024-02-01")
  }
]);

// 3. ORDERS (com dados desnormalizados)
db.orders.insertMany([
  {
    order_id: "ORD001",
    customer_id: "CUST001",
    customer_info: {
      name: "João Silva",
      email: "joao.silva@email.com"
    },
    items: [
      {
        product_id: "PROD001",
        name: "Notebook Dell Inspiron 15",
        quantity: 1,
        unit_price: 3499.99,
        total: 3499.99
      }
    ],
    subtotal: 3499.99,
    shipping_cost: 50.00,
    total: 3549.99,
    status: "completed",
    order_date: new Date("2024-03-15"),
    shipping_address: {
      street: "Rua das Flores, 123",
      city: "São Paulo",
      state: "SP",
      zip_code: "01234-567"
    },
    payment_status: "paid"
  },
  {
    order_id: "ORD002",
    customer_id: "CUST002",
    customer_info: {
      name: "Maria Santos",
      email: "maria.santos@email.com"
    },
    items: [
      {
        product_id: "PROD002",
        name: "Camiseta Nike Dri-FIT",
        quantity: 2,
        unit_price: 129.99,
        total: 259.98
      },
      {
        product_id: "PROD005",
        name: "Jogo de Panelas Tramontina",
        quantity: 1,
        unit_price: 299.90,
        total: 299.90
      }
    ],
    subtotal: 559.88,
    shipping_cost: 30.00,
    total: 589.88,
    status: "processing",
    order_date: new Date("2024-04-01"),
    shipping_address: {
      street: "Av. Atlântica, 456",
      city: "Rio de Janeiro",
      state: "RJ",
      zip_code: "22021-000"
    },
    payment_status: "paid"
  }
]);

// 4. CART_ITEMS
db.cart_items.insertMany([
  {
    cart_id: "CART001",
    customer_id: "CUST003",
    product_id: "PROD004",
    product_info: {
      name: "Smartphone Samsung Galaxy S23",
      price: 3999.99,
      image_url: "https://example.com/images/prod004.jpg"
    },
    quantity: 1,
    unit_price: 3999.99,
    total_price: 3999.99,
    added_at: new Date("2024-04-10")
  },
  {
    cart_id: "CART002",
    customer_id: "CUST001",
    product_id: "PROD003",
    product_info: {
      name: "Livro: Clean Code",
      price: 89.90,
      image_url: "https://example.com/images/prod003.jpg"
    },
    quantity: 2,
    unit_price: 89.90,
    total_price: 179.80,
    added_at: new Date("2024-04-15")
  }
]);

// 5. PRODUCT_REVIEWS
db.product_reviews.insertMany([
  {
    review_id: "REV001",
    product_id: "PROD001",
    customer_id: "CUST001",
    customer_name: "João Silva",
    rating: 5,
    comment: "Excelente notebook, atende todas as minhas necessidades!",
    review_date: new Date("2024-04-01"),
    helpful_count: 12,
    verified_purchase: true
  },
  {
    review_id: "REV002",
    product_id: "PROD002",
    customer_id: "CUST002",
    customer_name: "Maria Santos",
    rating: 4,
    comment: "Ótima qualidade, mas a numeração veio um pouco apertada.",
    review_date: new Date("2024-04-05"),
    helpful_count: 8,
    verified_purchase: true
  }
]);

print("Database seeded successfully!");
print("Customers: " + db.customers.countDocuments());
print("Products: " + db.products.countDocuments());
print("Orders: " + db.orders.countDocuments());
print("Cart Items: " + db.cart_items.countDocuments());
print("Reviews: " + db.product_reviews.countDocuments());
