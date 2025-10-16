function calcular() {
  const filamento = 0.13;        // R$ por g, fixo
  const depreciacaoPorHora = 1.50; // R$/h, fixo

  const tempo = parseFloat(document.getElementById("tempo").value) || 0;
  const maoobraPercent = parseFloat(document.getElementById("maoobra").value) || 0;
  const peso = parseFloat(document.getElementById("peso").value) || 0;

  // Calculo do custo do filamento por projeto
  const custoFilProj = filamento * peso;
 
  // Cálculo do custo da máquina (depreciação)
  const custoDepreciacao = tempo * depreciacaoPorHora;

  // Custo Quase Final
  const custoquasefinal = custoFilProj + custoDepreciacao;
  
  // Preço final
  const final = custoquasefinal + (maoobraPercent / 100) * custoquasefinal;

  document.getElementById("resultado").innerText = 
    "Preço final aproximado: R$ " + final.toFixed(2);
}
