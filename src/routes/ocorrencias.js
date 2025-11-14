const express = require('express')
const router = express.Router()
const Ocorrencia = require('../models/Ocorrencia')

router.post('/criar', async (req, res) => {
    const {descricao, endereco} = req.body

    const novaOcorrencia = new Ocorrencia({
        descricao, 
        endereco
    })

    await novaOcorrencia.save()

    res.status(201).json({message: 'Ocorrência criada com sucesso!', ocorrencia: novaOcorrencia})
})

router.get('/listar', async (req, res) => {
    const ocorrencias = await Ocorrencia.findById()
    res.status(200).json(ocorrencias)
})

app.get('/teste', (req, res) => {
    res.status(200).json({ message: 'O SERVIDOR ESTÁ FUNCIONANDO!' })
})


module.exports = router


