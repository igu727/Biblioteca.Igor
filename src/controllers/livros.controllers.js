const livrosService = require('../services/livros.services')

const listarLivros = async (req, res) => {
    try {
        const livros = await livrosService.listarTodosLivros()
        res.status(200).json({ total: livros.length, livros });
    } catch (error) {
        res.status(500).json({ mensagem: 'Erro interno ao listar livros.', erro: error });
    }
};

module.exports = {
    listarLivros
};

module.exports = { listarLivros };