let maquinas = [];

// ABRIR CADASTRO

function abrirCadastro() {
  document.getElementById("modalCadastro").style.display = "flex";
}

// FECHAR CADASTRO

function fecharCadastro() {
  document.getElementById("modalCadastro").style.display = "none";
}

// ABRIR MINHAS

function abrirMinhas() {
  document.getElementById("modalMinhas").style.display = "flex";
  renderizarMinhas();
}

// FECHAR MINHAS

function fecharMinhas() {
  document.getElementById("modalMinhas").style.display = "none";
}

// MOSTRAR PREVIEW

function mostrarPreview(event) {
  const preview = document.getElementById("preview");

  preview.src = URL.createObjectURL(event.target.files[0]);

  preview.style.display = "block";
}

// CADASTRAR

function cadastrarMaquina() {
  const arquivo = document.getElementById("imagem").files[0];

  if (!arquivo) {
    alert("Selecione uma imagem.");
    return;
  }

  let maquina = {
    id: Date.now(),
    nome: document.getElementById("nome").value,

    modelo: document.getElementById("modelo").value,

    ano: document.getElementById("ano").value,

    localizacao: document.getElementById("localizacao").value,

    contato: document.getElementById("contato").value,

    preco: document.getElementById("preco").value,

    imagem: URL.createObjectURL(arquivo),
  };

  maquinas.push(maquina);

  renderizarCards();

  limparCampos();

  fecharCadastro();

  alert("Máquina cadastrada com sucesso!");
}

// LIMPAR

function limparCampos() {
  document.getElementById("nome").value = "";

  document.getElementById("modelo").value = "";

  document.getElementById("ano").value = "";

  document.getElementById("localizacao").value = "";

  document.getElementById("contato").value = "";

  document.getElementById("preco").value = "";

  document.getElementById("imagem").value = "";

  document.getElementById("preview").style.display = "none";
}

// RENDERIZAR CARDS

function renderizarCards(lista = maquinas) {
  const cards = document.getElementById("cards");

  cards.innerHTML = "";

  lista.forEach((m, index) => {
    cards.innerHTML += `

          <div class="card">

            <img src="${m.imagem}">

            <div class="card-content">

              <div class="nome">
                ${m.nome}
              </div>

              <div class="modelo">
                ${m.modelo}
              </div>

              <div class="preco">
                R$ ${m.preco}/hora
              </div>

              <div class="info">
                <style>
.material-symbols-outlined {
  font-variation-settings:
  'FILL' 0,
  'wght' 400,
  'GRAD' 0,
  'opsz' 24
}
</style> Ano: ${m.ano}
              </div>

              <div class="info">
                📍 ${m.localizacao}
              </div>

              <div class="info">
                📞 ${m.contato}
              </div>

            </div>

          </div>

        `;
  });
}

// MINHAS MAQUINAS

function renderizarCards(lista = maquinas) {
  const cards = document.getElementById("cards");

  cards.innerHTML = "";

  lista.forEach((m, index) => {
    cards.innerHTML += `

      <div class="card">

        <img src="${m.imagem}">

        <div class="card-content">

          <div class="nome">
            ${m.nome}
          </div>

          <div class="modelo">
            ${m.modelo}
          </div>

          <div class="preco">
            R$ ${m.preco}/hora
          </div>

          <div class="info">
            Ano: ${m.ano}
          </div>

          <div class="info">
            📍 ${m.localizacao}
          </div>

          <div class="info">
            📞 ${m.contato}
          </div>

          <!-- AÇÕES -->

          <div class="acoes-card">

            <button
              class="editar"
              onclick="editar(${m.id})"
            >
              Editar
            </button>

            <button
              class="excluir"
              onclick="excluir(${m.id})"
            >
              Excluir
            </button>

          </div>

        </div>

      </div>

    `;
  });
}

// EXCLUIR

function excluir(id) {
  const confirmar = confirm("Deseja realmente excluir?");

  if (confirmar) {
    maquinas = maquinas.filter((m) => m.id !== id);

    buscarMaquinas();
  }
}

// EDITAR

function editar(id) {
  const maquina = maquinas.find((m) => m.id === id);

  const novoPreco = prompt("Digite o novo preço:", maquina.preco);

  if (novoPreco) {
    maquina.preco = novoPreco;

    buscarMaquinas();
  }
}

// BUSCA
