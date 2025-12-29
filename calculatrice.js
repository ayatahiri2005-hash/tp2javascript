let resultValue = document.querySelector(".resulta");
let resultText = ""; // Chaîne vide au départ

let operation = "";

// Fonction pour ajouter un chiffre
function addNumber(num) {
  if (resultValue.textContent === "0") {
    resultText = num;
  } else {
    resultText += num;
  }
  resultValue.textContent = resultText;
}

// Fonction pour ajouter une opération
function addOperation(op) {
  if (resultText !== "") {
    resultText += op;
    operation = op;
    resultValue.textContent = resultText;
  }
}

// Fonction pour effacer
function clearResult() {
  resultText = "";
  resultValue.textContent = "0";
}

// Fonction pour calculer
function calculate() {
  try {
    // ⚠️ Attention : eval() est utilisé ici pour simplifier,
    // mais il faut éviter en vrai projet pour des raisons de sécurité.
    let result = eval(resultText);
    resultValue.textContent = result;
    resultText = result.toString();
  } catch (e) {
    resultValue.textContent = "Erreur";
    resultText = "";
  }
}

// Raccourcis pour les boutons
document.querySelector(".one").onclick = () => addNumber("1");
document.querySelector(".two").onclick = () => addNumber("2");
document.querySelector(".three").onclick = () => addNumber("3");
document.querySelector(".four").onclick = () => addNumber("4");
document.querySelector(".five").onclick = () => addNumber("5");
document.querySelector(".six").onclick = () => addNumber("6");
document.querySelector(".seven").onclick = () => addNumber("7");
document.querySelector(".eight").onclick = () => addNumber("8");
document.querySelector(".nine").onclick = () => addNumber("9");
document.querySelector(".zero").onclick = () => addNumber("0");

document.querySelector(".plus").onclick = () => addOperation("+");
document.querySelector(".moin").onclick = () => addOperation("-");
document.querySelector(".mult").onclick = () => addOperation("*");
document.querySelector(".divi").onclick = () => addOperation("/");

document.querySelector(".egale").onclick = calculate;
document.querySelector(".del").onclick = clearResult;
