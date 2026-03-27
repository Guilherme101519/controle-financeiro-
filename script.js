let transacoes = [];

function adicionar() {
  const descricao = document.getElementById("descricao").value;
  const valor = parseFloat(document.getElementById("valor").value);
  const tipo = document.getElementById("tipo").value;

  if (!descricao || !valor) {
    alert("Preencha os campos!");
    return;
  }

  const transacao = {
    descricao,
    valor,
    tipo
  };

  transacoes.push(transacao);
  atualizarTela();
}

function atualizarTela() {
  const lista = document.getElementById("lista");
  const saldoEl = document.getElementById("saldo");

  lista.innerHTML = "";

  let saldo = 0;

  transacoes.forEach((t) => {
    const li = document.createElement("li");
    li.textContent = `${t.descricao} - R$ ${t.valor} (${t.tipo})`;
    lista.appendChild(li);

    saldo += t.tipo === "receita" ? t.valor : -t.valor;
  });

  saldoEl.textContent = saldo;
}