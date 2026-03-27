// ================= PARTE 1 =================
let notas1 = [];
notas1.push(10);
notas1.push(9);
notas1.push(8);
notas1.push(7);

let soma1 = notas1[1] + notas1[3];
console.log("Soma específica: " + soma1);

// ================= PARTE 2 =================
let notas2 = [];
notas2.push(5);
notas2.push(10);

let soma2 = 0;
for (let i = 0; i < notas2.length; i++) {
  soma2 += notas2[i];
}

let media = soma2 / notas2.length;
console.log("A média é: " + media);

// ================= PARTE 3 =================
let frutas = ["maça", "banana", "abacaxi"]; // string
let idade = [19, 50, 14, 25]; // int
let presenca = [true, false, false, true]; // bool

let pessoas = [
  { nome: "Eduardo", idade: 20 },
  { nome: "Felipe", idade: 20 },
  { nome: "Ivne", idade: 20 },
  { nome: "Pietro", idade: 20 },
];

// Operações com array frutas
frutas.push("Ameixa"); // adiciona no final
console.log("Após push:", frutas);

frutas.pop(); // remove último
console.log("Após pop:", frutas);

frutas.shift(); // remove primeiro
console.log("Após shift:", frutas);

frutas.unshift("banana"); // adiciona no início
console.log("Após unshift:", frutas);