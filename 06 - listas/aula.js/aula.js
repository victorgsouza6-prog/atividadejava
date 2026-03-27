
//1
let numero = 5;

for (let i = 1; i <= 10; i++) {
    console.log(numero + " x " + i + " = " + (numero * i));
}


//2
let lista = [1, 2, 3, 4, 5, 6];

for (let i in lista) {
    if (lista[i] % 2 === 0) {
        console.log(lista[i]);
    }
}

//3
let nomes = ["Victor", "Joao", "Vanessa", "Maria"];

for (let i in nomes) {
    if (nomes[i][0] === "V") {
        console.log(nomes[i]);
    }
}

//4
let pares = [];

for (let i = 10; i <= 50; i++) {
    if (i % 2 === 0) {
        pares.push(i);
    }
}

console.log(pares);

//5
let medias = [2, 7, 3, 8, 10, 4];

for (let i in medias) {
    if (medias[i] < 5) {
        console.log(medias[i]);
    }
}

//6
let notas = [2, 7, 3, 8, 10, 4];
let maior = notas[0];

for (let i in notas) {
    if (notas[i] > maior) {
        maior = notas[i];
    }
}

console.log("Maior nota:", maior);
