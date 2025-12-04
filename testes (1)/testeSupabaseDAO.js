// Importa as classes necessárias para o teste
const Aventureiro = require('../classes/Aventureiro');
const AventureiroDAO = require('../modelo/AventureiroDAO');

// Função principal de teste, marcada como 'async' para poder usar 'await'
async function testarDAO() {
  console.log('--- INICIANDO TESTES DO AVENTUREIRODAO COM SUPABASE ---');

  // 1. Instanciação do DAO
  const aventureiroDAO = new AventureiroDAO();

  // Dados do aventureiro que usaremos para o teste
  const idTeste = 999;
  const dadosAventureiro = new Aventureiro(idTeste, "Aventureiro Teste", "Guerreiro");

  try {
    // --- TESTE DE LIMPEZA (GARANTIR QUE NÃO HÁ DADOS ANTIGOS) ---
    console.log('\n1. Verificando se existe algum aventureiro de teste antigo para limpar...');
    await aventureiroDAO.delete(idTeste);
    console.log('Limpeza concluída.');

    // --- TESTE DE CRIAÇÃO (ADD) ---
    console.log('\n2. Testando: Adicionar novo aventureiro...');
    const novoAventureiro = await aventureiroDAO.add(dadosAventureiro);
    if (novoAventureiro && novoAventureiro.id === idTeste) {
      console.log('✅ SUCESSO: Aventureiro adicionado:', novoAventureiro);
    } else {
      throw new Error('❌ FALHA: Não foi possível adicionar o aventureiro.');
    }

    // --- TESTE DE LEITURA DE TODOS (GETALL) ---
    console.log('\n3. Testando: Buscar todos os aventureiros...');
    const todosAventureiros = await aventureiroDAO.getAll();
    if (todosAventureiros && todosAventureiros.length > 0) {
      console.log(`✅ SUCESSO: Total de aventureiros encontrados: ${todosAventureiros.length}`);
      // console.log(todosAventureiros); // Descomente para ver a lista completa
    } else {
      throw new Error('❌ FALHA: Não foi possível buscar todos os aventureiros.');
    }

    // --- TESTE DE LEITURA POR ID (GET) ---
    console.log(`\n4. Testando: Buscar aventureiro pelo ID ${idTeste}...`);
    const aventureiroEncontrado = await aventureiroDAO.get(idTeste);
    if (aventureiroEncontrado && aventureiroEncontrado.id === idTeste) {
      console.log('✅ SUCESSO: Aventureiro encontrado:', aventureiroEncontrado);
    } else {
      throw new Error('❌ FALHA: Não foi possível encontrar o aventureiro pelo ID.');
    }

    // --- TESTE DE ATUALIZAÇÃO (UPDATE) ---
    console.log(`\n5. Testando: Atualizar o aventureiro ID ${idTeste}...`);
    const dadosParaAtualizar = { nome: 'Aventureiro Atualizado', nivel: 5 };
    const aventureiroAtualizado = await aventureiroDAO.update(idTeste, dadosParaAtualizar);
    if (aventureiroAtualizado && aventureiroAtualizado.nome === 'Aventureiro Atualizado' && aventureiroAtualizado.nivel === 5) {
      console.log('✅ SUCESSO: Aventureiro atualizado:', aventureiroAtualizado);
    } else {
      throw new Error('❌ FALHA: Não foi possível atualizar o aventureiro.');
    }

    // --- TESTE DE EXCLUSÃO (DELETE) ---
    console.log(`\n6. Testando: Deletar o aventureiro ID ${idTeste}...`);
    const aventureiroDeletado = await aventureiroDAO.delete(idTeste);
    if (aventureiroDeletado && aventureiroDeletado.id === idTeste) {
      console.log('✅ SUCESSO: Aventureiro deletado:', aventureiroDeletado);
    } else {
      throw new Error('❌ FALHA: Não foi possível deletar o aventureiro.');
    }

    // --- VERIFICAÇÃO FINAL ---
    console.log(`\n7. Verificando se o aventureiro ID ${idTeste} foi realmente deletado...`);
    const naoDeveExistir = await aventureiroDAO.get(idTeste);
    if (naoDeveExistir === null) {
      console.log('✅ SUCESSO: Aventureiro não foi encontrado, como esperado.');
    } else {
      throw new Error('❌ FALHA: Aventureiro ainda existe no banco após a exclusão.');
    }

    console.log('\n--- TODOS OS TESTES FORAM CONCLUÍDOS COM SUCESSO! ---');

  } catch (error) {
    console.error('\n--- UM ERRO OCORREU DURANTE OS TESTES ---');
    console.error(error.message);
  }
}

// Executa a função de teste
testarDAO();

