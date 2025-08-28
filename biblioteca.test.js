const bibliotecaService = require('./biblioteca.service')

// esta retornando mesnagem de erro caso valor vazio - CRIAR
test('Verificar se o nome do livro está vazio', function() {
    const resultado = bibliotecaService.criarLivro("", "Lucas", 2020, "Drama");
    expect(resultado).toBe("Erro: Nome é obrigatório!");
});
test('Verificar se o autor do livro está vazio', function() {
    const resultado = bibliotecaService.criarLivro("O Livro", "", 2020, "Drama");
    expect(resultado).toBe("Erro: Autor é obrigatório!");
});
test('Verificar se o ano publicação do livro está vazio', function() {
    const resultado = bibliotecaService.criarLivro("O Livro", "Lucas", null, "Drama");
    expect(resultado).toBe("Erro: Ano de publicação é obrigatório!");
});

// esta retornando mensagem de erro caso valor vazio - BUSCAR
test('Verificar se a busca por nome está retornando erro', function() {
    const resultado = bibliotecaService.buscarLivroPorNome("");
    expect(resultado).toBe("Erro: Título é obrigatório para busca");
});
test('Verificar se a busca por categoria está retornando erro', function() {
    const resultado = bibliotecaService.buscarLivroPorCategoria("");
    expect(resultado).toBe("Erro: Categoria é obrigatória para busca");
});

// verificando se funcao criar funciona
test('Verificar se o livro está sendo criado com sucesso', function() {
    const resultado = bibliotecaService.criarLivro("O Livro", "Lucas", 2020, "Drama");
    expect(resultado.nome).toBe("O Livro");
});

// vericando se realmente busca
test("Verificando se esta buscando", () => {
    bibliotecaService.criarLivro("O Livro", "Lucas", 2020, "suspense");
    const resultadoNome = bibliotecaService.buscarLivroPorNome("O Livro")
    expect(resultadoNome.nome).toBe("O Livro")
    const resultadoCategoria = bibliotecaService.buscarLivroPorCategoria("suspense")
    expect(resultadoCategoria.categoria).toBe("suspense")
    const resultadoLista = bibliotecaService.listarLivros();
    expect(resultadoLista[0].nome).toBe('O Livro');
})


