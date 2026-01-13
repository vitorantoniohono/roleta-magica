
// -----------------------------------------> SISTEMA DO PADRÃO-12 <-----------------------------------------

const formPadrao12 = document.getElementById("form-padrao-12");
let timeLinePadrao12 = [];
// -- > TYPES
// const verdePadrao12 = [];
// const azulPadrao12 = [13,14,15,16,17,18,19,20,21,22,23,24];
// const amareloPadrao12 = [];
// const vermelhoPadrao12 = [];
// --> SUPER TYPES
// const vermelhoSuperTypePadrao12 = [];
// const azulSuperTypePadrao12 = [1,2,3,4,5,6,7,8,9,10,11,12];
// --> TypeA
// const verdePadrao12 = [];
// const azulPadrao12 = [13,14,15,16,17,18,19,20,21,22,23,24];
// const amareloPadrao12 = [];
// const vermelhoPadrao12 = [];

const typesNumbersPadrao12 = {
    0: {

        type: "",
        superType: "verde",
        caixa3: "verde",
        caixa4: "",
        caixa5: "",
        caixa6: "verde",
        historico:"",
        corEscrita: "verde",
        
    },
    1: {
        type: "azul",
        superType: "",
        caixa3: "azul",
        caixa4: "",
        caixa5: "",
        caixa6: "verde",
        historico:"", 
        corEscrita: "vermelho",
                  
    },
    2: {
        type: "azul",
        superType: "verde",
        caixa3: "vermelho",
        caixa4: "",
        caixa5: "verde",
        caixa6: "",
        historico:"",
        corEscrita: "preto",
        
    },
    3: {
        type: "azul",
        superType: "",
        caixa3: "verde",
        caixa4: "",
        caixa5: "",
        caixa6: "verde",
        historico:"",
        corEscrita: "vermelho",
        
    },
    4: {
        type: "amarelo",
        superType: "verde",
        caixa3: "vermelho",
        caixa4: "",
        caixa5: "verde",
        caixa6: "verde",
        historico:"",
        corEscrita: "preto",
       
    },
    5: {
        type: "amarelo",
        superType: "verde",
        caixa3: "azul",
        caixa4: "verde",
        caixa5: "verde",
        caixa6: "",
        historico:"",
        corEscrita: "vermelho",
        
    },
    6: {
        type: "amarelo",
        superType: "azul",
        caixa3: "amarelo",
        caixa4: "azul",
        caixa5: "",
        caixa6: "",
        historico:"",
        corEscrita: "preto",
        
    },
    7: {
        type: "vermelho",
        superType: "",
        caixa3: "verde",
        caixa4: "azul",
        caixa5: "verde",
        caixa6: "",
        historico:"",
        corEscrita: "vermelho",
        
    },
    8: {
        type: "vermelho",
        superType: "",
        caixa3: "amarelo",
        caixa4: "azul",
        caixa5: "verde",
        caixa6: "verde",
        historico:"",
        corEscrita: "preto",
    },
    9: {
        type: "vermelho",
        superType: "",
        caixa3: "azul",
        caixa4: "",
        caixa5: "verde",
        caixa6: "verde",
        historico:"",
        corEscrita: "vermelho",
    },
    10: {
        type: "verde",
        superType: "",
        caixa3: "amarelo",
        caixa4: "verde",
        caixa5: "verde",
        caixa6: "verde",
        historico:"",
        corEscrita: "preto",
    },
    11: {
        type: "verde",
        superType: "",
        caixa3: "amarelo",
        caixa4: "verde",
        caixa5: "verde",
        caixa6: "verde",
        historico:"",
        corEscrita: "preto",
    },
    12: {
        type: "verde",
        superType: "azul",
        caixa3: "verde",
        caixa4: "verde",
        caixa5: "",
        caixa6: "",
        historico:"",
        corEscrita: "vermelho",
    },
    13: {
        type: "azul",
        superType: "",
        caixa3: "amarelo",
        caixa4: "verde",
        caixa5: "",
        caixa6: "verde",
        historico:"",
        corEscrita: "preto",
    },
    14: {
        type: "azul",
        superType: "",
        caixa3: "azul",
        caixa4: "",
        caixa5: "verde",
        caixa6: "verde",
        historico:"",
        corEscrita: "vermelho",
    },
    15: {
        type: "azul",
        superType: "",
        caixa3: "vermelho",
        caixa4: "",
        caixa5: "verde",
        caixa6: "verde",
        historico:"",
        corEscrita: "preto",
    },
    16: {
        type: "amarelo",
        superType: "verde",
        caixa3: "azul",
        caixa4: "",
        caixa5: "",
        caixa6: "",
        historico:"",
        corEscrita: "vermelho",
    },
    17: {
        type: "amarelo",
        superType: "",
        caixa3: "vermelho",
        caixa4: "verde",
        caixa5: "verde",
        caixa6: "",
        historico:"",
        corEscrita: "preto",
    },
    18: {
        type: "amarelo",
        superType: "",
        caixa3: "verde",
        caixa4: "verde",
        caixa5: "verde",
        caixa6: "",
        historico:"",
        corEscrita: "vermelho",
    },
    19: {
        type: "vermelho",
        superType: "",
        caixa3: "vermelho",
        caixa4: "",
        caixa5: "verde",
        caixa6: "verde",
        historico:"",
        corEscrita: "vermelho",
    },
    20: {
        type: "vermelho",
        superType: "",
        caixa3: "azul",
        caixa4: "",
        caixa5: "",
        caixa6: "verde",
        historico:"",
        corEscrita: "preto",
    },
    21: {
        type: "vermelho",
        superType: "azul",
        caixa3: "vermelho",
        caixa4: "azul",
        caixa5: "",
        caixa6: "",
        historico:"",
        corEscrita: "vermelho",
    },
    22: {
        type: "verde",
        superType: "",
        caixa3: "verde",
        caixa4: "verde",
        caixa5: "azul",
        caixa6: "",
        historico:"",
        corEscrita: "preto",
    },
    23: {
        type: "verde",
        superType: "",
        caixa3: "amarelo",
        caixa4: "verde",
        caixa5: "azul",
        caixa6: "verde",
        historico:"",
        corEscrita: "vermelho",
    },
    24: {
        type: "verde",
        superType: "azul",
        caixa3: "azul",
        caixa4: "",
        caixa5: "verde",
        caixa6: "",
        historico:"",
        corEscrita: "preto",
    },
    25: {
        type: "azul",
        superType: "",
        caixa3: "vermelho",
        caixa4: "verde",
        caixa5: "verde",
        caixa6: "",
        historico:"",
        corEscrita: "vermelho",
    },
    26: {
        type: "azul",
        superType: "",
        caixa3: "verde",
        caixa4: "",
        caixa5: "",
        caixa6: "verde",
        historico:"",
        corEscrita: "preto",
    },
    27: {
        type: "azul",
        superType: "verde",
        caixa3: "amarelo",
        caixa4: "verde",
        caixa5: "",
        caixa6: "",
        historico:"",
        corEscrita: "vermelho",
    },
    28: {
        type: "amarelo",
        superType: "verde",
        caixa3: "verde",
        caixa4: "verde",
        caixa5: "",
        caixa6: "",
        historico:"",
        corEscrita: "preto",
    },
    29: {
        type: "amarelo",
        superType: "",
        caixa3: "verde",
        caixa4: "verde",
        caixa5: "verde",
        caixa6: "",
        historico:"",
        corEscrita: "preto",
    },
    30: {
        type: "amarelo",
        superType: "",
        caixa3: "amarelo",
        caixa4: "verde",
        caixa5: "verde",
        caixa6: "azul",
        historico:"",
        corEscrita: "vermelho",
    },
    31: {
        type: "vermelho",
        superType: "",
        caixa3: "azul",
        caixa4: "",
        caixa5: "verde",
        caixa6: "azul",
        historico:"",
        corEscrita: "preto",
    },
    32: {
        type: "vermelho",
        superType: "",
        caixa3: "vermelho",
        caixa4: "",
        caixa5: "",
        caixa6: "azul",
        historico:"",
        corEscrita: "vermelho",
    },
    33: {
        type: "vermelho",
        superType: "",
        caixa3: "azul",
        caixa4: "",
        caixa5: "",
        caixa6: "",
        historico:"",
        corEscrita: "preto",
    },
    34: {
        type: "verde",
        superType: "verde",
        caixa3: "vermelho",
        caixa4: "verde",
        caixa5: "",
        caixa6: "",
        historico:"",
        corEscrita: "vermelho",
    },
    35: {
        type: "verde",
        superType: "verde",
        caixa3: "verde",
        caixa4: "verde",
        caixa5: "",
        caixa6: "",
        historico:"",
        corEscrita: "preto",
    },
    36: {
        type: "verde",
        superType: "",
        caixa3: "amarelo",
        caixa4: "",
        caixa5: "",
        caixa6: "",
        historico:"",
        corEscrita: "vermelho",
    },
};

formPadrao12.addEventListener("submit", (event) => {
    event.preventDefault();
    const input = document.getElementById("input-padrao-12");
    if (input.value === "" || input.value === " " || input.value === "  ") {
        alert("Digite um número");
        return;
    }
    const num = Math.floor(Number(input.value));
    input.value = "";
    if (num < 0 || num > 36 || isNaN(num)) {
        alert("Número inválido");
        return;
    }

    timeLinePadrao12.push(num);
    updateNumberListPadrao12();
    updateNumberListPadrao12Cores();
    updateNumberCaixa3();
    updateNumberCaixa4();
    updateNumberCaixa5();
    updateNumberCaixa6();
    updateNumberhistorico();

});

const quadradoPadrao12Body = document.getElementById("quadrado-padrao-12-body");
const quadradoPadrao12BodyCores = document.getElementById("quadrado-padrao-12-body-cores");
const caixa3 = document.getElementById("quadrado-caixa3");
const caixa4 = document.getElementById("quadrado-caixa4");
const caixa5 = document.getElementById("quadrado-caixa5");
const caixa6 = document.getElementById("quadrado-caixa6");
const historico = document.getElementById("quadrado-historico");

function updateNumberListPadrao12() {
    let spanList = "";
    timeLinePadrao12
        .slice()
        .reverse()
        .map((num) => {
            let className =
                typesNumbersPadrao12[num].superType.length > 0
                    ? `numero-escrito-branco numero-${typesNumbersPadrao12[num].superType}`
                    : `numero-escrito-${typesNumbersPadrao12[num].corEscrita}`;
            spanList += `<span class="numero-quadrado-padrao-12 ${className}">${num}</span>`;
        });
    quadradoPadrao12Body.innerHTML = spanList;
    addClickEventToElements(quadradoPadrao12Body.children);
}

function updateNumberListPadrao12Cores() {
    let spanList = "";
    timeLinePadrao12
        .slice()
        .reverse()
        .map((num) => {
            let className =
                typesNumbersPadrao12[num].type.length > 0
                    ? `numero-escrito-branco numero-${typesNumbersPadrao12[num].type}`
                    : `numero-escrito-${typesNumbersPadrao12[num].corEscrita}`;
            spanList += `<span class="numero-quadrado-padrao-12 ${className}">${num}</span>`;
        });
    quadradoPadrao12BodyCores.innerHTML = spanList;
    addClickEventToElements(quadradoPadrao12BodyCores.children);
}

function updateNumberCaixa3() {
    let spanList = "";
    timeLinePadrao12
        .slice()
        .reverse()
        .map((num) => {
            let className =
                typesNumbersPadrao12[num].caixa3.length > 0
                    ? `numero-escrito-branco numero-${typesNumbersPadrao12[num].caixa3}`
                    : `numero-escrito-${typesNumbersPadrao12[num].corEscrita}`;
            spanList += `<span class="numero-quadrado-padrao-12 ${className}">${num}</span>`;
        });
    caixa3.innerHTML = spanList;
    addClickEventToElements(caixa3.children);
}

function updateNumberCaixa4() {
    let spanList = "";
    timeLinePadrao12
        .slice()
        .reverse()
        .map((num) => {
            let className =
                typesNumbersPadrao12[num].caixa4.length > 0
                    ? `numero-escrito-branco numero-${typesNumbersPadrao12[num].caixa4}`
                    : `numero-escrito-${typesNumbersPadrao12[num].corEscrita}`;
            spanList += `<span class="numero-quadrado-padrao-12 ${className}">${num}</span>`;
        });
    caixa4.innerHTML = spanList;
    addClickEventToElements(caixa4.children);
}

function updateNumberCaixa5() {
    let spanList = "";
    timeLinePadrao12
        .slice()
        .reverse()
        .map((num) => {
            let className =
                typesNumbersPadrao12[num].caixa5.length > 0
                    ? `numero-escrito-branco numero-${typesNumbersPadrao12[num].caixa5}`
                    : `numero-escrito-${typesNumbersPadrao12[num].corEscrita}`;
            spanList += `<span class="numero-quadrado-padrao-12 ${className}">${num}</span>`;
        });
    caixa5.innerHTML = spanList;
    addClickEventToElements(caixa5.children);
}

function updateNumberCaixa6() {
    let spanList = "";
    timeLinePadrao12
        .slice()
        .reverse()
        .map((num) => {
            let className =
                typesNumbersPadrao12[num].caixa6.length > 0
                    ? `numero-escrito-branco numero-${typesNumbersPadrao12[num].caixa6}`
                    : `numero-escrito-${typesNumbersPadrao12[num].corEscrita}`;
            spanList += `<span class="numero-quadrado-padrao-12 ${className}">${num}</span>`;
        });
    caixa6.innerHTML = spanList;
    addClickEventToElements(caixa6.children);
}

function updateNumberhistorico() {
    let spanList = "";
    timeLinePadrao12
        .slice()
        .reverse()
        .map((num) => {
            let className =
                typesNumbersPadrao12[num].historico.length > 0
                    ? `numero-escrito-branco numero-${typesNumbersPadrao12[num].historico}`
                    : `numero-escrito-${typesNumbersPadrao12[num].corEscrita}`;
            spanList += `<span class="numero-quadrado-padrao-12 ${className}">${num}</span>`;
        });
    historico.innerHTML = spanList;
    addClickEventToElements(historico.children);
}


function resetTimeLinePadrao12() {
    timeLinePadrao12 = [];
    updateNumberListPadrao12();
    updateNumberListPadrao12Cores();
    updateNumberCaixa3();
    updateNumberCaixa4();
    updateNumberCaixa5();
    updateNumberCaixa6();
    updateNumberhistorico();
}

// -----------------------------------------> SISTEMA DE NÚMEROS MARCADOS E INPUT <-----------------------------------------
let numbersElements = [
    // {id: 0, number: 3, color: "vermelho", type: "tier", elements: []},       
];

// OBJETO PARA CONTROLAR QUAIS IDS ESTÃO MARCADOS E QUAIS NÃO
let markedNumbers = {
  // 0: 0,
  // 1: 0,
  // 2: 1,
  // 3: 3,
  // 4: 2,
};

const numberTypes = {
  0: "zero",
  1: "orfao",
  2: "voisins",
  3: "zero",
  4: "voisins",
  5: "tier",
  6: "orfao",
  7: "voisins",
  8: "tier",
  9: "orfao",
  10: "tier",
  11: "tier",
  12: "zero",
  13: "tier",
  14: "orfao",
  15: "zero",
  16: "tier",
  17: "orfao",
  18: "voisins",
  19: "voisins",
  20: "orfao",
  21: "voisins",
  22: "voisins",
  23: "tier",
  24: "tier",
  25: "voisins",
  26: "zero",
  27: "tier",
  28: "voisins",
  29: "voisins",
  30: "tier",
  31: "orfao",
  32: "zero",
  33: "tier",
  34: "orfao",
  35: "zero",
  36: "tier",
};

const numerosMarcacoes = [
  "", // --> QUANDO O NÚMERO NÃO ESTÁ MARCADO
  "numero-text-marcado-yellow",
  "numero-text-marcado-orange",
  "numero-text-marcado-purple",
];

let arrayInput = []; // --> ARRAY QUE GUARDA OS NÚMEROS QUE ESTÃO DENTRO DO INPUT
const totalNumbers = [
  0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21,
  22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36,
];
const tierNumbers = [33, 16, 24, 5, 10, 23, 8, 30, 11, 36, 13, 27];
const orfaoNumbers = [1, 20, 14, 31, 9, 6, 34, 17];
const voisinsNumbers = [22, 18, 29, 7, 28, 25, 2, 21, 4, 19 ,12, 35, 3, 26, 0, 32, 15];
const vermelhoNumbers = [9, 12, 18, 21, 27, 30, 16, 19];
const pretoNumbers = [8, 11, 17, 20, 26, 29, 28, 31, 10, 13];


// ARRAYS DE TIPOS
let tierArray = [];
let orfaoArray = [];
let voisinsArray = [];

// ARRAYS DE CORES
let vermelhosArray = [];
let pretosArray = [];

// ARRAY GUARDANDO INFORMAÇÃO DA SETA DE CADA NÚMERO DO INPUT
let setaNumeros = [
  // [3, ""], [5, "imgFlipH"] --> EXEMPLO
];

// QUANTIDADE DE NÚMEROS QUE PODE FICAR DENTRO DO INPUT
const numerosDentroInput = 50;

// INPUT
const input = document.getElementById("textInput");
const tierSpan = document.querySelector("#tierSpan");
const orfaoSpan = document.querySelector("#orfaoSpan");
const voisinsSpan = document.querySelector("#voisinsSpan");

const tierFeedbackDivText = document.getElementById(
  "tier-feedback-number-list-text"
);
const orfaoFeedbackDivText = document.getElementById(
  "orfao-feedback-number-list-text"
);
const voisinsFeedbackDivText = document.getElementById(
  "voisins-feedback-number-list-text"
);


// PARTE DA ATUALIZAÇÃO DOS NÚMEROS EM RELAÇÃO ÀS CORES
const vermelhoQntddText = document.getElementById("vermelho-number-qntdd");
const pretoQntddText = document.getElementById("preto-number-qntdd");
const quantidadeNumerosInputSpan = document.getElementById(
  "quantidade-numeros-input-span"
);

miniFeedbacksUpdate();
input.addEventListener("keyup", (e) => {
  if (e.key == "," || e.key == " " || e.key == "Enter") {
    changeContagens();
  }
});

function miniFeedbacksUpdate() {
  // UPDATE DA CONTAGEM DE CADA UM DOS GRUPOS
  let tierContagem = tierArray.length;
  let orfaoContagem = orfaoArray.length;
  let voisinsContagem = voisinsArray.length;

 tierSpan.innerHTML = tierContagem + "x";
  orfaoSpan.innerHTML = orfaoContagem + "x";
  voisinsSpan.innerHTML = voisinsContagem + "x";
  
  numbersElements = [];
  // UPDATE NA LISTA DE NÚMEROS DE CADA GRUPO
  let tierNumberList = tierArray
    .map((num) => {
      let colorNum = returnsColorNumber(num[0]);
      let idNumber = num[2]; // VARIÁVEL PARA ATRIBUIR O ID DO NÚMERO
      numbersElements.push({
        id: idNumber,
        number: num[0],
        color: colorNum,
        type: "tier",
        elements: [],
      });
      return `
            <span class="numero-text numero-${colorNum} numero-text-id-${idNumber} ${
        numerosMarcacoes[markedNumbers[idNumber]]
      }">
                <img src="./images/seta.png" alt="Seta" class="imgSetaCustom ${
                  num[1]
                }">
                ${num[0]}
            </span>
        `;
    })
    .join("");
  let orfaoNumberList = orfaoArray
    .map((num) => {
      let colorNum = returnsColorNumber(num[0]);
      let idNumber = num[2];
      numbersElements.push({
        id: idNumber,
        number: num[0],
        color: colorNum,
        type: "orfao",
        elements: [],
      });
      return `
            <span class="numero-text numero-${colorNum} numero-text-id-${idNumber} ${
        numerosMarcacoes[markedNumbers[idNumber]]
      }">
                <img src="./images/seta.png" alt="Seta" class="imgSetaCustom ${
                  num[1]
                }">
                ${num[0]}
            </span>
        `;
    })
    .join("");
  let voisinsNumberList = voisinsArray
    .map((num) => {
      let colorNum = returnsColorNumber(num[0]);
      let idNumber = num[2];
      numbersElements.push({
        id: idNumber,
        number: num[0],
        color: colorNum,
        type: "voisins",
        elements: [],
      });
      return `
            <span class="numero-text numero-${colorNum} numero-text-id-${idNumber} ${
        numerosMarcacoes[markedNumbers[idNumber]]
      }">
                <img src="./images/seta.png" alt="Seta" class="imgSetaCustom ${
                  num[1]
                }">
                ${num[0]}
            </span>
        `;
    })
    .join("");
  let zeroNumberList = zeroArray
    .map((num) => {
      let colorNum = returnsColorNumber(num[0]);
      let idNumber = num[2];
      numbersElements.push({
        id: idNumber,
        number: num[0],
        color: colorNum,
        type: "zero",
        elements: [],
      });
      return `
            <span class="numero-text numero-${colorNum} numero-text-id-${idNumber} ${
        numerosMarcacoes[markedNumbers[idNumber]]
      }">
                <img src="./images/seta.png" alt="Seta" class="imgSetaCustom ${
                  num[1]
                }">
                ${num[0]}
            </span>
        `;
    })
    .join("");

  tierFeedbackDivText.innerHTML = tierNumberList;
  orfaoFeedbackDivText.innerHTML = orfaoNumberList;
  voisinsFeedbackDivText.innerHTML = voisinsNumberList;
  
  tierFeedbackDivText.scrollTop = tierFeedbackDivText.scrollHeight;
  orfaoFeedbackDivText.scrollTop = orfaoFeedbackDivText.scrollHeight;
  voisinsFeedbackDivText.scrollTop = voisinsFeedbackDivText.scrollHeight;
}

function colorNumbersUpdate() {
  let vermelhoContagem = vermelhosArray.length;
  let pretoContagem = pretosArray.length;

  vermelhoQntddText.innerHTML = `${vermelhoContagem}x`;
  pretoQntddText.innerHTML = `${pretoContagem}x`;
}

function returnsColorNumber(number) {
  if (vermelhoNumbers.includes(number)) {
    return "vermelho";
  } else if (pretoNumbers.includes(number)) {
    return "preto";
  } else if (number == 0) {
    return "verde";
  } else {
    return null;
  }
}
// FUNÇÃO PARA PEGAR O ARRAY DE ITENS HTML COMO PARÂMETRO ATRIBUIR UMA FUNÇÃO DE CLIQUE PARA TODOS ELES
function addClickEventToElements(elements) {
  const elementsArray = Array.from(elements);
  elementsArray.forEach((element, i) => {
    element.addEventListener("click", () => {
      let indexCorreto = timeLinePadrao12.length - 1 - i;
      timeLinePadrao12.splice(indexCorreto, 1);
      updateNumberListPadrao12();
      updateNumberListPadrao12Cores();
      updateNumberCaixa3();
      updateNumberCaixa4();
      updateNumberCaixa5();
      updateNumberCaixa6();

    
    });
  });
}


/* ============================================================
   CONFIGURAÇÕES DO SISTEMA
============================================================ */
const CONFIG = {
    wheelOrder: [
        0, 32, 15, 19, 4, 21, 2, 25, 17, 34, 6, 27, 13, 36,
        11, 30, 8, 23, 10, 5, 24, 16, 33, 1, 20, 14, 31, 9,
        22, 18, 29, 7, 28, 12, 35, 3, 26
    ],

    rouletteNumbers: {
        0: { color: 'G', parity: 'Zero', half: 'Zero' }, 1: { color: 'R', parity: 'Impar', half: 'Low' },
        2: { color: 'B', parity: 'Par', half: 'Low' }, 3: { color: 'R', parity: 'Impar', half: 'Low' },
        4: { color: 'B', parity: 'Par', half: 'Low' }, 5: { color: 'R', parity: 'Impar', half: 'Low' },
        6: { color: 'B', parity: 'Par', half: 'Low' }, 7: { color: 'R', parity: 'Impar', half: 'Low' },
        8: { color: 'B', parity: 'Par', half: 'Low' }, 9: { color: 'R', parity: 'Impar', half: 'Low' },
        10: { color: 'B', parity: 'Par', half: 'Low' }, 11: { color: 'B', parity: 'Impar', half: 'Low' },
        12: { color: 'R', parity: 'Par', half: 'Low' }, 13: { color: 'B', parity: 'Impar', half: 'Low' },
        14: { color: 'R', parity: 'Par', half: 'Low' }, 15: { color: 'B', parity: 'Impar', half: 'Low' },
        16: { color: 'R', parity: 'Par', half: 'Low' }, 17: { color: 'B', parity: 'Impar', half: 'Low' },
        18: { color: 'R', parity: 'Par', half: 'Low' }, 19: { color: 'R', parity: 'Impar', half: 'High' },
        20: { color: 'B', parity: 'Par', half: 'High' }, 21: { color: 'R', parity: 'Impar', half: 'High' },
        22: { color: 'B', parity: 'Par', half: 'High' }, 23: { color: 'R', parity: 'Impar', half: 'High' },
        24: { color: 'B', parity: 'Par', half: 'High' }, 25: { color: 'R', parity: 'Impar', half: 'High' },
        26: { color: 'B', parity: 'Par', half: 'High' }, 27: { color: 'R', parity: 'Impar', half: 'High' },
        28: { color: 'B', parity: 'Par', half: 'High' }, 29: { color: 'B', parity: 'Impar', half: 'High' },
        30: { color: 'R', parity: 'Par', half: 'High' }, 31: { color: 'B', parity: 'Impar', half: 'High' },
        32: { color: 'R', parity: 'Par', half: 'High' }, 33: { color: 'B', parity: 'Impar', half: 'High' },
        34: { color: 'R', parity: 'Par', half: 'High' }, 35: { color: 'B', parity: 'Impar', half: 'High' },
        36: { color: 'R', parity: 'Par', half: 'High' }
    },

    tabelaPuxadas: {
        0: [10, 20, 30], 1: [17], 2: [22], 3: [33], 4: [22], 5: [25, 15, 35],
        6: [20], 7: [17], 8: [0, 20], 9: [19], 10: [0], 11: [0, 20],
        12: [33, 15], 13: [20], 14: [17], 15: [9, 35], 16: [3], 17: [20, 7],
        18: [2], 19: [9], 20: [17], 21: [22], 22: [2], 23: [0],
        24: [35, 15, 25], 25: [20, 22], 26: [10], 27: [20], 28: [17],
        29: [17], 30: [0, 20], 31: [19], 32: [10], 33: [3], 34: [20],
        35: [33, 15], 36: [20]
    },

    tabelaCamuflados: {
        0: [19, 28], 1: [10, 29], 2: [11, 20, 29], 3: [12, 21, 30],
        4: [13, 22, 31], 5: [14, 23, 32], 6: [15, 24, 33], 7: [17, 25, 34],
        8: [17, 26, 35], 9: [18, 27, 36]
    }
};

/* ============================================================
   ENGINE
============================================================ */
window.game = {
    history: [],
    maxHistory: 50,
    numNeighbors: 2,

    getProps: n => CONFIG.rouletteNumbers[n],
    getColor: n => CONFIG.rouletteNumbers[n]?.color || "G",

    getNeighbors(target, count) {
        const idx = CONFIG.wheelOrder.indexOf(target);
        if (idx === -1) return [];
        const len = CONFIG.wheelOrder.length;
        const arr = [];

        for (let i = 1; i <= count; i++) {
            arr.push(CONFIG.wheelOrder[(idx + i) % len]);
            arr.push(CONFIG.wheelOrder[(idx - i + len) % len]);
        }
        return [...new Set(arr)];
    },

    calculateConfidence(type) {
        if (this.history.length < 2) return 50;

        const a = this.getProps(this.history[0]);
        const b = this.getProps(this.history[1]);
        if (!a || !b) return 50;

        let score = 0;

        if (type === "PUXADA") {
            if (a.color === b.color) score += 0.5;
            if (a.half === b.half) score += 0.5;
            if (a.parity === b.parity) score += 0.5;
        } else {
            if (a.color !== b.color) score += 0.5;
            if (a.half !== b.half) score += 0.5;
            if (a.parity !== b.parity) score += 0.5;
        }

        return Math.round((score / 1.5) * 70 + 30);
    },

    generateSignals() {
        const last = this.history[0];
        if (last === undefined)
            return { puxada: null, camuflado: null, recommendedType: null };

        const puxTargets = CONFIG.tabelaPuxadas[last] || [];
        const camTargets = CONFIG.tabelaCamuflados[last % 10] || [];

        const puxada = puxTargets.length
            ? {
                targets: puxTargets,
                type: "PUXADA",
                confidence: this.calculateConfidence("PUXADA")
            }
            : null;

        const camuflado = camTargets.length
            ? {
                targets: camTargets,
                type: "CAMUFLADO",
                confidence: this.calculateConfidence("CAMUFLADO")
            }
            : null;

        let rec = null;

        if (puxada && camuflado)
            rec = puxada.confidence >= camuflado.confidence ? "PUXADA" : "CAMUFLADO";
        else if (puxada)
            rec = "PUXADA";
        else if (camuflado)
            rec = "CAMUFLADO";

        return { puxada, camuflado, recommendedType: rec };
    },

    startFlow() {
        const arr = [];
        let ok = true;

        for (let i = 1; i <= 5; i++) {
            const v = parseInt(document.getElementById(`start-n${i}`).value);
            if (isNaN(v) || v < 0 || v > 36) ok = false;
            arr.push(v);
        }

        if (!ok) {
            document.getElementById("start-error").classList.remove("hidden");
            return;
        }

        this.history = [...arr];

        document.getElementById("start-modal").classList.add("hidden");
        document.getElementById("main-app").classList.remove("hidden");

        updateAll();
    }
};

/* ============================================================
   RENDER
============================================================ */
function renderRacetracker() {
    const last = game.history[0];
    const n = game.numNeighbors;
    const ns = game.getNeighbors(last, n);

    const html = CONFIG.wheelOrder.map(x => `
        <div class="sequence-number bg-${game.getColor(x)}
            ${x === last ? "is-target" : ns.includes(x) ? "is-neighbor" : "opacity-40"}">
            ${x}
        </div>
    `).join("");

    return `
        <div class="space-y-4 pt-2 pb-4 border-b border-gray-700">
            <h2 class="text-xl font-bold text-neon-green flex items-center gap-2">
                <i data-lucide="compass" class="w-5 h-5"></i> RACETRACKER
            </h2>
            <div id="racetracker-sequence"
                class="bg-gray-900 rounded-lg border border-gray-700 flex overflow-x-auto p-2">
                ${html}
            </div>
        </div>
    `;
}

function renderSignals() {
    const { puxada, camuflado, recommendedType } = game.generateSignals();
    const last = game.history[0];

    const chip = last !== undefined
        ? `<span class="px-3 py-1 rounded-full text-black font-extrabold bg-${game.getColor(last)}">${last}</span>`
        : "N/A";

    const status = recommendedType
        ? `ENTRADA RECOMENDADA: ${recommendedType}`
        : `AGUARDANDO...`;

    function card(sig) {
        if (!sig) return `
            <div class="p-4 rounded-xl bg-gray-800 border border-gray-700 text-center">
                <p class="text-gray-500 font-bold">SINAL INDISPONÍVEL</p>
            </div>
        `;

        const rec = sig.type === recommendedType;

        return `
            <div class="p-4 rounded-xl border ${rec ? "border-neon-green bg-recommended shadow-xl" : "border-gray-700 bg-gray-800"
            } text-center">
                <h4 class="text-lg font-bold ${sig.type === "PUXADA" ? "text-blue-400" : "text-purple-400"
            }">${sig.type}</h4>

                <div class="h-px bg-gray-600 my-2"></div>

                <p class="text-gray-300 text-sm">Alvos:</p>
                <p class="text-white text-2xl font-black">${sig.targets.join(", ")}</p>

                <p class="mt-2 text-sm text-gray-400">${sig.confidence}% Confiança</p>
            </div>
        `;
    }

    return `
        <div class="space-y-4 pt-4 pb-4 border-b border-gray-700">
            <h2 class="text-xl font-bold text-neon-green flex items-center gap-2">
                <i data-lucide="zap" class="w-5 h-5"></i> ORACLE DE SINAIS
            </h2>

            <div class="p-4 rounded-xl text-center border ${recommendedType ? "border-neon-green bg-green-900/40" : "border-gray-700 bg-gray-800"
        }">
                <p class="text-gray-400 uppercase text-sm mb-2">Status do Sistema:</p>
                <p class="text-white text-xl font-black">${status}</p>

                <div class="flex justify-between mt-4 text-sm">
                    <span class="text-gray-400">Último: ${chip}</span>
                    <span class="px-3 py-1 rounded-full bg-white text-black font-bold">ANALISANDO</span>
                </div>
            </div>

            <div class="grid grid-cols-2 gap-3">
                ${card(puxada)}
                ${card(camuflado)}
            </div>
        </div>
    `;
}

function renderControls() {
    return `
        <div class="space-y-4 pb-4 border-b border-gray-700">

            <h2 class="text-xl font-bold text-neon-green flex items-center gap-2">
                <i data-lucide="search" class="w-5 h-5"></i> RASTREAMENTO & INPUT
            </h2>

            <div class="bg-gray-800 p-4 rounded-xl border border-gray-700">
                <p class="text-xs text-gray-400 mb-2">Novo giro:</p>

                <div class="flex gap-2">
                    <input type="number" id="new-spin-input"
                           class="flex-1 p-3 bg-gray-900 border border-gray-600 text-white rounded">

                    <button onclick="registerSpin()" class="btn-vibrant text-black font-bold rounded px-6">
                        OK
                    </button>
                </div>
            </div>

            <div class="bg-gray-800 p-4 rounded-xl border border-gray-700">
                <p class="text-xs text-gray-400 mb-2">Configurar vizinhos:</p>

                <div class="flex gap-2">
                    <button onclick="setNeighbors(2)" class="flex-1 py-2 rounded bg-gray-700 text-gray-300">2</button>
                    <button onclick="setNeighbors(3)" class="flex-1 py-2 rounded bg-gray-700 text-gray-300">3</button>
                    <button onclick="setNeighbors(4)" class="flex-1 py-2 rounded bg-gray-700 text-gray-300">4</button>
                </div>
            </div>

        </div>
    `;
}

function renderHistory() {
    const hist = game.history;

    const html = hist
        .map(n => `<div class="sequence-number bg-${game.getColor(n)} w-8 h-8 text-xs">${n}</div>`)
        .join("");

    return `
        <div class="space-y-4 pt-4">
            <h2 class="text-xl font-bold text-neon-green flex items-center gap-2">
                <i data-lucide="bar-chart-2" class="w-5 h-5"></i> HISTÓRICO (${hist.length})
            </h2>

            <div class="bg-gray-800 p-4 rounded-xl border border-gray-700">
                <div class="flex flex-wrap gap-2 justify-center max-h-60 overflow-y-auto">
                    ${html}
                </div>
            </div>
        </div>
    `;
}

/* ============================================================
   UPDATE
============================================================ */
function updateAll() {
    const app = document.getElementById("app-content");

    app.innerHTML =
        renderRacetracker() +
        renderSignals() +
        renderControls() +
        renderHistory();

    lucide.createIcons();

    setTimeout(() => {
        const target = document.querySelector(".sequence-number.is-target");
        const seq = document.getElementById("racetracker-sequence");

        if (target && seq) {
            const center = seq.offsetWidth / 2;
            seq.scrollLeft = target.offsetLeft - center + target.offsetWidth / 2;
        }
    }, 50);
}

window.game.updateUI = updateAll;

/* ============================================================
   CONTROLES
============================================================ */
function setNeighbors(n) {
    game.numNeighbors = n;
    updateAll();
}

function registerSpin() {
    const v = parseInt(document.getElementById("new-spin-input").value);

    if (isNaN(v) || v < 0 || v > 36) {
        alert("Número inválido!");
        return;
    }

    game.history.unshift(v);
    if (game.history.length > game.maxHistory)
        game.history.pop();

    updateAll();
}

/* ============================================================
   EVENTOS INICIAIS
============================================================ */
document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("start-btn").onclick = () => game.startFlow();

    const input = document.getElementById("new-spin-input");
    if (input) {
        input.addEventListener("keypress", e => {
            if (e.key === "Enter") registerSpin();
        });
    }

    lucide.createIcons();
});
