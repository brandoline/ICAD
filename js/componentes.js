async function carregarComponente(seletor, arquivo) {
  const elemento = document.querySelector(seletor);
  if (!elemento) return;

  try {
    const resposta = await fetch(arquivo);
    if (!resposta.ok) throw new Error(`Erro ao carregar ${arquivo}`);
    elemento.innerHTML = await resposta.text();
  } catch (erro) {
    console.error(erro);
  }
}

carregarComponente("#navbar", "/componentes/navbar.html");
carregarComponente("#footer", "/componentes/footer.html");