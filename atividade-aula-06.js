
    // Atividade de Consultas avançadas em MongoDB

    // ---------- Preparação ----------
    db.produtos.drop()
    db.clientes.drop()

    // Inserindo produtos
    db.produtos.insertMany([
    { nome: "Notebook Pro 15", categoria: "Informatica", preco: 4599.90, estoque: 15, avaliacao: 4.7, ativo: true, tags: ["premium","trabalho"] },
    { nome: "Notebook Gamer X", categoria: "Informatica", preco: 7299.00, estoque: 8, avaliacao: 4.9, ativo: true, tags: ["gamer","premium"] },
    { nome: "Notebook Basic", categoria: "Informatica", preco: 1899.00, estoque: 22, avaliacao: 3.5, ativo: true, tags: ["basico"] },
    { nome: "Smartphone Ultra", categoria: "Celulares", preco: 5999.00, estoque: 30, avaliacao: 4.8, ativo: true, tags: ["premium","5g"] },
    { nome: "Smartphone Lite", categoria: "Celulares", preco: 1299.00, estoque: 45, avaliacao: 4.1, ativo: true, tags: ["basico"] },
    { nome: "Smartphone Pro", categoria: "Celulares", preco: 3499.00, estoque: 18, avaliacao: 4.6, ativo: true, tags: ["premium","5g"] },
    { nome: "Tablet Max", categoria: "Tablets", preco: 2799.00, estoque: 12, avaliacao: 4.4, ativo: true, tags: ["premium"] },
    { nome: "Tablet Kids", categoria: "Tablets", preco: 899.00, estoque: 0, avaliacao: 4.2, ativo: false, tags: ["infantil"] },
    { nome: "Smart TV 55", categoria: "TV", preco: 3299.00, estoque: 10, avaliacao: 4.7, ativo: true, tags: ["premium","4k"] },
    { nome: "Smart TV 43", categoria: "TV", preco: 1999.00, estoque: 14, avaliacao: 4.3, ativo: true, tags: ["basico","4k"] },
    { nome: "Fone Bluetooth Pro", categoria: "Audio", preco: 599.00, estoque: 50, avaliacao: 4.5, ativo: true, tags: ["premium","wireless"] },
    { nome: "Caixa de Som Max", categoria: "Audio", preco: 349.00, estoque: 35, avaliacao: 4.0, ativo: true, tags: ["basico"] },
    { nome: "Monitor Gamer 27", categoria: "Informatica", preco: 2199.00, estoque: 9, avaliacao: 4.8, ativo: true, tags: ["gamer","premium"] },
    { nome: "Teclado Mecanico", categoria: "Informatica", preco: 399.00, estoque: 27, avaliacao: 4.5, ativo: true, tags: ["gamer","acessorio"] },
    { nome: "Mouse Gamer Pro", categoria: "Informatica", preco: 249.00, estoque: 60, avaliacao: 4.2, ativo: true, tags: ["gamer","acessorio"] }
    ])

    // Inserindo clientes
    db.clientes.insertMany([
    { nome: "Ana Lima", email: "ana.lima@email.com", cidade: "Vitoria", uf: "ES", vip: true, ativo: true, totalGasto: 28500 },
    { nome: "Bruno Souza", email: "bruno.souza@gmail.com", cidade: "Vila Velha", uf: "ES", vip: false, ativo: true, totalGasto: 3200 },
    { nome: "Carla Mendes", email: "carla@empresa.com.br", cidade: "Cariacica", uf: "ES", vip: true, ativo: true, totalGasto: 41000 },
    { nome: "Diego Ferreira", email: "diego.f@email.com", cidade: "Serra", uf: "ES", vip: false, ativo: true, totalGasto: 5800 },
    { nome: "Elena Costa", email: "elena.costa@gmail.com", cidade: "Sao Paulo", uf: "SP", vip: true, ativo: true, totalGasto: 52000 },
    { nome: "Felipe Araujo", email: "felipe@hotmail.com", cidade: "Rio de Janeiro", uf: "RJ", vip: false, ativo: true, totalGasto: 1500 },
    { nome: "Gabriela Nunes", email: "gabi.nunes@email.com", cidade: "Vitoria", uf: "ES", vip: true, ativo: false, totalGasto: 19800 },
    { nome: "Henrique Pinto", email: "h.pinto@empresa.com.br", cidade: "Belo Horizonte", uf: "MG", vip: true, ativo: false, totalGasto: 33000 },
    { nome: "Isabela Rocha", email: "isabela.r@gmail.com", cidade: "Vitoria", uf: "ES", vip: false, ativo: true, totalGasto: 7600 },
    { nome: "Joao Oliveira", email: "joao.oliveira@email.com", cidade: "Vila Velha", uf: "ES", vip: true, ativo: true, totalGasto: 38000 },
    { nome: "Karen Alves", email: "karen.alves@gmail.com", cidade: "Serra", uf: "ES", vip: false, ativo: true, totalGasto: 2100 },
    { nome: "Lucas Martins", email: "lucas.m@hotmail.com", cidade: "Guarapari", uf: "ES", vip: false, ativo: true, totalGasto: 899 }
    ])

    // Conferindo
    print("Produtos: " + db.produtos.countDocuments())
    print("Clientes: " + db.clientes.countDocuments())


    // ---------- Operadores ----------

    // OR → uma condição já basta
    db.produtos.find({
    $or: [
        { categoria: "Informatica" },
        { avaliacao: { $gt: 4.5 } }
    ]
    })

    // AND implícito (tudo ao mesmo tempo)
    db.produtos.find({
    ativo: true,
    estoque: { $gt: 0 },
    avaliacao: { $gt: 4.3 }
    })

    // AND explícito (mesma coisa)
    db.produtos.find({
    $and: [
        { ativo: true },
        { estoque: { $gt: 0 } },
        { avaliacao: { $gt: 4.3 } }
    ]
    })

    // NOR → nenhuma condição pode ser verdadeira
    db.clientes.find({
    $nor: [
        { vip: true },
        { ativo: false }
    ]
    })

    // NOT → invertendo condição
    db.produtos.find({
    avaliacao: { $not: { $lt: 4.0 } }
    })


    // ---------- Regex ----------

    // contém "Pro"
    db.produtos.find({ nome: { $regex: "Pro" } })

    // começa com "Smart"
    db.produtos.find({ nome: { $regex: "^Smart" } })

    // gamer (ignorando maiúsculas)
    db.produtos.find({ nome: { $regex: "gamer", $options: "i" } })

    // gmail
    db.clientes.find({ email: { $regex: "gmail\\.com$" } })

    // cidade começa com V
    db.clientes.find({ cidade: { $regex: "^V" } })


    // ---------- Ordenação ----------

    // maior avaliação primeiro
    db.produtos.find().sort({ avaliacao: -1 })

    // categoria + preço
    db.produtos.find().sort({ categoria: 1, preco: 1 })

    // clientes ativos por gasto
    db.clientes.find({ ativo: true }).sort({ totalGasto: -1 })


    // ---------- Paginação ----------

    // top 5 mais caros
    db.produtos.find().sort({ preco: -1 }).limit(5)

    // próxima "página"
    db.produtos.find().sort({ preco: -1 }).skip(5).limit(5)

    // páginas simples
    db.produtos.find().sort({ nome: 1 }).skip(0).limit(4)
    db.produtos.find().sort({ nome: 1 }).skip(4).limit(4)
    db.produtos.find().sort({ nome: 1 }).skip(8).limit(4)


    // ---------- Extras ----------

    // gamer ou premium + bem avaliados
    db.produtos.find({
    $or: [{ tags: "gamer" }, { tags: "premium" }],
    avaliacao: { $gt: 4.4 },
    ativo: true
    }).sort({ preco: -1 })

    // VIP do ES começando com vogal
    db.clientes.find({
    vip: true,
    uf: "ES",
    nome: { $regex: "^[AEIOUaeiou]" }
    }).sort({ totalGasto: -1 })