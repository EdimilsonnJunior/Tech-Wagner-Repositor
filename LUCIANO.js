
let nomes = ["Notebook", "Mouse", "Teclado"];
let precos = [3500, 50, 120];
let estoques = [10, 3, 8];
let caixaDia = 0;

function Sistema() {
  let opcao = "";

  while (opcao != "5") {
    opcao = prompt(
      "MENU\n" +
      "1 - Cadastrar produto\n" +
      "2 - Realizar venda\n" +
      "3 - Repor estoque\n" +
      "4 - Consultar produto\n" +
      "5 - Encerrar dia (Sair)\n\n" +
      "Caixa do Dia: R$ " + caixaDia.toFixed(2)
    );

    if (opcao == null) {
      opcao = "5";
    }

    switch (opcao) {

     
      case "1":
        let nome = prompt("Nome do produto:");
        let preco = parseFloat(prompt("Preço do produto:"));
        let qtd = parseFloat(prompt("Quantidade em estoque:"));

        if (preco < 0 || qtd < 0) {
          alert("Preço e quantidade não podem ser negativos!");
        } else if (isNaN(preco) || isNaN(qtd) || nome == null || nome == "") {
          alert("Dados inválidos!");
        } else {
          nomes.push(nome);
          precos.push(preco);
          estoques.push(qtd);
          alert("Produto cadastrado!");
        }
        break;

    
      case "2":
        let nomeV = prompt("Nome do produto a vender:");
        if (nomeV == null) {
          nomeV = "";
        }

        
        let posV = -1;
        let kV = 0;
        while (kV < nomes.length) {
          if (nomes[kV].toLowerCase() == nomeV.toLowerCase()) {
            posV = kV;
          }
          kV = kV + 1;
        }

        if (posV == -1) {
          alert("Produto não encontrado!");
        } else {
          let qtdV = parseFloat(prompt("Quantidade desejada (disponível: " + estoques[posV] + "):"));

          if (isNaN(qtdV) || qtdV <= 0) {
            alert("Quantidade inválida!");
          } else if (qtdV > estoques[posV]) {
            alert("Estoque insuficiente! Disponível: " + estoques[posV]);
          } else {
            estoques[posV] = estoques[posV] - qtdV;
            let totalV = qtdV * precos[posV];
            caixaDia = caixaDia + totalV;
            alert("Venda realizada! Total: R$ " + totalV.toFixed(2));
          }
        }
        break;

   
      case "3":
        let nomeR = prompt("Nome do produto para repor:");
        if (nomeR == null) {
          nomeR = "";
        }

        let posR = -1;
        let kR = 0;
        while (kR < nomes.length) {
          if (nomes[kR].toLowerCase() == nomeR.toLowerCase()) {
            posR = kR;
          }
          kR = kR + 1;
        }

        if (posR == -1) {
          alert("Produto não encontrado!");
        } else {
          let qtdR = parseFloat(prompt("Quantas unidades adicionar?"));

          if (isNaN(qtdR) || qtdR <= 0) {
            alert("Quantidade inválida!");
          } else {
            estoques[posR] = estoques[posR] + qtdR;
            alert("Estoque atualizado! " + nomes[posR] + " agora tem " + estoques[posR] + " unidade(s).");
          }
        }
        break;

    
      case "4":
        let nomeC = prompt("Nome do produto a consultar:");
        if (nomeC == null) {
          nomeC = "";
        }

        let posC = -1;
        let kC = 0;
        while (kC < nomes.length) {
          if (nomes[kC].toLowerCase() == nomeC.toLowerCase()) {
            posC = kC;
          }
          kC = kC + 1;
        }

        if (posC == -1) {
          alert("Produto não encontrado!");
        } else {
          alert("Produto: " + nomes[posC] + "\nPreço: R$ " + precos[posC] + "\nEstoque atual: " + estoques[posC]);
        }
        break;

      
      case "5":
        alert("Encerrando o dia... veja o relatório na tela.");
        break;

      default:
        alert("Opção inválida!");
    }
  }

  
  let texto = "<h2>Estoque Final</h2>";
  texto = texto + "<table>";
  texto = texto + "<tr><th>Produto</th><th>Preço</th><th>Estoque</th></tr>";

  let i = 0;
  while (i < nomes.length) {
    if (estoques[i] < 5) {
      texto = texto + "<tr class='critico'>";
    } else {
      texto = texto + "<tr>";
    }
    texto = texto + "<td>" + nomes[i] + "</td>";
    texto = texto + "<td>R$ " + precos[i] + "</td>";
    texto = texto + "<td>" + estoques[i] + "</td>";
    texto = texto + "</tr>";
    i = i + 1;
  }
  texto = texto + "</table>";


  texto = texto + "<h2>Faturamento do Dia</h2>";
  texto = texto + "<p>R$ " + caixaDia.toFixed(2) + "</p>";


  texto = texto + "<h2>Estoque Crítico (menos de 5)</h2>";
  let achou = 0;
  i = 0;
  while (i < nomes.length) {
    if (estoques[i] < 5) {
      texto = texto + "<p>" + nomes[i] + " - " + estoques[i] + " unidade(s)</p>";
      achou = 1;
    }
    i = i + 1;
  }
  if (achou == 0) {
    texto = texto + "<p>Nenhum produto crítico.</p>";
  }

  document.getElementById("resultado").innerHTML = texto;
}
