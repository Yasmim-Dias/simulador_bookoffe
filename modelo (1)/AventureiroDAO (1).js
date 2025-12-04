/**
 * Classe Data Access Object (DAO) para a entidade Aventureiro.
 * Esta versão se comunica com uma tabela 'aventureiro' em um banco de dados Supabase.
 *
 * Realiza operações de CRUD (Create, Retrieve, Update, Delete).
 */

// Importa a função para criar um cliente Supabase.
const { createClient } = require('@supabase/supabase-js');
// Importa a classe de modelo Aventureiro para validação.
const Aventureiro = require("../classes/Aventureiro");

// Carrega as variáveis de ambiente do arquivo .env
require('dotenv').config();

class AventureiroDAO {
  constructor() {
    // Inicializa o cliente Supabase com as credenciais do arquivo .env.
    // O cliente Supabase é o nosso principal meio de comunicação com o banco de dados.
    this.supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);
  }

  /**
   * Busca um aventureiro específico pelo seu ID.
   * @param {number} id - O ID do aventureiro a ser buscado.
   * @returns {Promise<object|null>} O objeto do aventureiro ou null se não for encontrado.
   */
  async get(id) {
    // A comunicação com o banco de dados é assíncrona, por isso usamos async/await.
    const { data, error } = await this.supabase
      .from('aventureiro') // Especifica a tabela 'aventureiro'
      .select('*')         // Queremos todas as colunas
      .eq('id', id)        // Onde a coluna 'id' seja igual ao id fornecido
      .single();           // Esperamos um único resultado

    if (error) {
      console.error('Erro ao buscar aventureiro:', error);
      return null;
    }

    return data;
  }

  /**
   * Retorna uma lista com todos os aventureiros.
   * @returns {Promise<Array>} Uma lista de objetos de aventureiros.
   */
  async getAll() {
    const { data, error } = await this.supabase
      .from('aventureiro')
      .select('*');

    if (error) {
      console.error('Erro ao buscar todos os aventureiros:', error);
      return []; // Retorna um array vazio em caso de erro.
    }

    return data;
  }

  /**
   * Adiciona um novo aventureiro ao banco de dados.
   * @param {Aventureiro} aventureiro - O objeto aventureiro a ser adicionado.
   * @returns {Promise<object|null>} O aventureiro adicionado ou null em caso de erro.
   */
  async add(aventureiro) {
    // Validamos se o objeto recebido é de fato uma instância da classe Aventureiro.
    if (aventureiro instanceof Aventureiro) {
      const { data, error } = await this.supabase
        .from('aventureiro')
        .insert({
          id: aventureiro.id,
          nome: aventureiro.nome,
          classe: aventureiro.classe,
          nivel: aventureiro.nivel,
        })
        .select() // Pede para retornar o objeto que foi inserido
        .single();

      if (error) {
        console.error('Erro ao adicionar aventureiro:', error);
        return null;
      }
      return data;
    }
    // Se não for uma instância válida, retorna null.
    return null;
  }

  /**
   * Atualiza os dados de um aventureiro existente.
   * @param {number} id - O ID do aventureiro a ser atualizado.
   * @param {object} novosDados - Um objeto com os novos dados (nome, classe, nivel).
   * @returns {Promise<object|null>} O aventureiro atualizado ou null se não for encontrado/erro.
   */
  async update(id, novosDados) {
    const { data, error } = await this.supabase
      .from('aventureiro')
      .update(novosDados) // Passa o objeto com os novos dados
      .eq('id', id)       // Onde o id corresponder
      .select()
      .single();

    if (error) {
      console.error('Erro ao atualizar aventureiro:', error);
      return null;
    }
    return data;
  }

  /**
   * Deleta um aventureiro do banco de dados pelo seu ID.
   * @param {number} id - O ID do aventureiro a ser deletado.
   * @returns {Promise<object|null>} O aventureiro que foi deletado ou null em caso de erro.
   */
  async delete(id) {
    // Primeiro, buscamos o aventureiro para poder retorná-lo após a exclusão.
    const aventureiroParaDeletar = await this.get(id);
    if (!aventureiroParaDeletar) {
      return null; // Não há o que deletar se não foi encontrado.
    }

    const { error } = await this.supabase
      .from('aventureiro')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('Erro ao deletar aventureiro:', error);
      return null;
    }
    return aventureiroParaDeletar; // Retorna o objeto que foi removido.
  }
}

module.exports = AventureiroDAO;

