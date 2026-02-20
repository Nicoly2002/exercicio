function verificarDados() {
    // Obter valores do formulário
    const nome = document.getElementById('nome').value;
    const anoNascimento = parseInt(document.getElementById('anoNascimento').value);
    
    // Validar entrada
    if (!nome || !anoNascimento) {
        alert('Preencha todos os campos!');
        return;
    }
    
    // Obter ano atual com objeto Date
    const anoAtual = new Date().getFullYear();
    
    // Operador matemático: calcular idade
    const idade = anoAtual - anoNascimento;
    
    // Verificações
    const maiorDeIdade = idade >= 18;
    const podeAposentar = idade >= 65;
    
    // Estrutura if/else
    let statusMaioridade;
    if (maiorDeIdade) {
        statusMaioridade = "Maior de idade";
    } else {
        statusMaioridade = "Menor de idade";
    }
    
    // Operador ternário
    const statusAposentadoria = podeAposentar ? "Pode se aposentar" : "Não pode se aposentar";
    
    // Operador lógico (&&)
    const observacao = (idade >= 18 && idade < 65) ? "Em idade ativa" : "";
    
    // Exibir resultado no HTML
    document.getElementById('resultado').innerHTML = `
        <h3>Resultado:</h3>
        <p><strong>Nome:</strong> ${nome}</p>
        <p><strong>Idade:</strong> ${idade} anos</p>
        <p><strong>Status:</strong> ${statusMaioridade}</p>
        <p><strong>Aposentadoria:</strong> ${statusAposentadoria}</p>
        ${observacao ? `<p><em>${observacao}</em></p>` : ''}
    `;
}

// Permitir envio com Enter
document.getElementById('formulario').addEventListener('submit', (e) => {
    e.preventDefault();
    verificarDados();
});