const express = require('express')
const app = express()
const dotenv = require('dotenv')
const mongoose = require('mongoose')
const router = require('./src/routes/ocorrencias')

// carregar variaveis
dotenv.config()

app.use(express.json()) // interpreta o corpo das requisicoes como JSON

// conectar ao banco
mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('Conectado ao MongoDB'))
    .catch((e) => console.error('Erro ao conectar ao MongoDB:', e));


//rotas
app.use(router)

const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
})