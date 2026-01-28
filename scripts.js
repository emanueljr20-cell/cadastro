const campos = [
    'nome',
    'cep',
    'rua',
    'bairro',
    'cidade',
    'estado'
];

const form = document.getElementById('formCadastro');
const mensagem = document.getElementById('mensagem');

// Salva os dados no LocalStorage
function salvarDados() {
    const dados = {};
    campos.forEach(campo => {
        dados[campo] = document.getElementById(campo).value;
    });

    localStorage.setItem('cadastroUsuario', JSON.stringify(dados));
}

// Restaura os dados ao carregar a página
function restaurarDados() {
    const dadosSalvos = localStorage.getItem('cadastroUsuario');
    if (!dadosSalvos) return;

    const dados = JSON.parse(dadosSalvos);
    campos.forEach(campo => {
        document.getElementById(campo).value = dados[campo] || '';
    });
}

// Busca endereço pelo CEP
async function buscarCEP(cep) {
    if (cep.length !== 8) return;

    try {
        const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
        const data = await response.json();

        if (data.erro) return;

        document.getElementById('rua').value = data.logradouro;
        document.getElementById('bairro').value = data.bairro;
        document.getElementById('cidade').value = data.localidade;
        document.getElementById('estado').value = data.uf;

    } catch (erro) {
        console.error('Erro ao buscar CEP', erro);
    }
}

// Evento do CEP
document.getElementById('cep').addEventListener('input', (e) => {
    const cep = e.target.value.replace(/\D/g, '');
    e.target.value = cep;
    buscarCEP(cep);
});

// Evento do botão Cadastrar
form.addEventListener('submit', (e) => {
    e.preventDefault();
    salvarDados();
    mensagem.textContent = 'Cadastro realizado com sucesso!';
});

// Inicialização
window.addEventListener('load', restaurarDados);
