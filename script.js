const input = document.querySelector('#cep');
const button = document.querySelector('.buscar');
const form = document.querySelector('#form-cep');
const endereco = document.querySelector('.endereco');

button.addEventListener('click', valorInput);
if (form) {
  form.addEventListener('submit', valorInput);
}

function valorInput(event) {
  event.preventDefault();
  const cepLimpo = input.value.replace(/\D/g, '');

  if (cepLimpo.length !== 8) {
    endereco.classList.add('erro');
    endereco.innerText = 'Digite um CEP válido com 8 números.';
    return;
  }

  endereco.classList.remove('erro');
  endereco.innerText = 'Buscando...';

  fetch(`https://viacep.com.br/ws/${cepLimpo}/json/`)
    .then((resolucao) => resolucao.json())
    .then((dados) => {
      if (dados.erro) {
        endereco.classList.add('erro');
        endereco.innerText = 'CEP não encontrado.';
        return;
      }

      const logradouro = dados.logradouro || 'Logradouro não informado';
      const bairro = dados.bairro || 'Bairro não informado';
      const cidadeUf = dados.localidade && dados.uf ? ` — ${dados.localidade}/${dados.uf}` : '';

      endereco.innerText = `${logradouro} - ${bairro}${cidadeUf}`;
    })
    .catch(() => {
      endereco.classList.add('erro');
      endereco.innerText = 'Erro ao consultar o CEP. Tente novamente.';
    });
}