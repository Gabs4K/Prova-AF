
const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const morgan = require('morgan');
const cors = require('cors');
const dns = require('dns');

const Movimentacao = require('./models/Movimentacao');

dns.setServers(['8.8.8.8']);

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.get('/', (req, res) => {
    res.json({ mensagem: 'API do Gestor Financeiro funcionando!' });
});

// Cadastrar movimentação
app.post('/movimentacoes', async (req, res) => {
    try {
        const movimentacao = new Movimentacao(req.body);

        await movimentacao.save();

        res.status(201).json(movimentacao);
    } catch (erro) {
        res.status(400).json({
            mensagem: 'Erro ao cadastrar movimentação',
            erro: erro.message
        });
    }
});

// Listar movimentações
app.get('/movimentacoes', async (req, res) => {
    try {
        const movimentacoes = await Movimentacao.find();

        res.json(movimentacoes);
    } catch (erro) {
        res.status(500).json({
            mensagem: 'Erro ao buscar movimentações',
            erro: erro.message
        });
    }
});

// Editar movimentação
app.put('/movimentacoes/:id', async (req, res) => {
    try {
        const movimentacao = await Movimentacao.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!movimentacao) {
            return res.status(404).json({
                mensagem: 'Movimentação não encontrada'
            });
        }

        res.json(movimentacao);
    } catch (erro) {
        res.status(400).json({
            mensagem: 'Erro ao editar movimentação',
            erro: erro.message
        });
    }
});

// Excluir movimentação
app.delete('/movimentacoes/:id', async (req, res) => {
    try {
        const movimentacao = await Movimentacao.findByIdAndDelete(
            req.params.id
        );

        if (!movimentacao) {
            return res.status(404).json({
                mensagem: 'Movimentação não encontrada'
            });
        }

        res.json({
            mensagem: 'Movimentação excluída com sucesso!'
        });
    } catch (erro) {
        res.status(400).json({
            mensagem: 'Erro ao excluir movimentação',
            erro: erro.message
        });
    }
});

const PORT = process.env.PORT || 3000;

mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log('MongoDB conectado!');

        app.listen(PORT, () => {
            console.log(`Servidor rodando na porta ${PORT}`);
        });
    })
    .catch((erro) => {
        console.log('Erro ao conectar ao MongoDB:', erro.message);
    });
