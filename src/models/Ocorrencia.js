const mongoose = require('mongoose')

const OcorrenciaSchema = new mongoose.Schema({
    id: {
        type: mongoose.Schema.Types.ObjectId,
    },
    descricao: {
        type: String,
        required: true
    },
    endereco: {
        type: String,
        required: true
    },
    data: {
        type: Date, 
        default: Date.now
    }
})

module.exports = mongoose.model('Ocorrencia', OcorrenciaSchema)