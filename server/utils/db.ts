import pkg from 'pg'

const { Pool } = pkg

const db = new Pool({
    host: 'localhost',
    port: 5433,
    user: 'meuuser',
    password: 'minhasenha',
    database: 'meubanco',
})

export default db