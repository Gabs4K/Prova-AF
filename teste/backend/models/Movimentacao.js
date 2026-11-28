
const mongoose = require('mongoose');

const movimentacaoSchema = new mongoose.Schema({
    tipo: {
        type: String,
        required: true,
        enum: ['receita', 'despesa']
    },
    descricao: {
        type: String,
        required: true
    },
    categoria: {
        type: String,
        required: true
    },
    valor: {
        type: Number,
        required: true,
        min: 0.01
    },
    data: {
        type: Date,
        required: true
    }
});

module.exports = mongoose.model('Movimentacao', movimentacaoSchema);
