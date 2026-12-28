import * as readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';

const rl = readline.createInterface({ input, output });

const urbana = {
    hora: 10000,
    medioDia: 30000,
    diaCompleto: 50000
};

const montaña = {
    hora: 15000,
    medioDia: 45000,
    diaCompleto: 70000
};

const electrica = {
    hora: 25000,
    medioDia: 70000,
    diaCompleto: 110000
};

 const tarifas = {
    Urbana: urbana,
    Montaña: montaña,
    Eléctrica: electrica
};

const tipos = ["Urbana", "Montaña", "Eléctrica"];

const tiempos = ["hora", "medioDia", "diaCompleto"];

console.log("--- LISTA DE TARIFAS ---");
console.table(tarifas);

let tipo = Number(await rl.question(`
    ¿Qué tipo de bicicleta prefieres?
    1. Urbana.
    2. Montaña.
    3. Eléctrica.
    `));

let cantidad = Number(await rl.question(
    '¿Cuántas bicicletas quieres? '
));

let tiempo = Number(await rl.question(`
    ¿Por cuánto tiempo usarás las bicicletas?
    1. 1 hora.
    2. Medio día.
    3. Día completo.
    `));

let total = tarifas[tipos[tipo - 1]][tiempos[tiempo - 1]] * cantidad;

console.log(`El total por ${cantidad} bicicletas es de $${total}`);

rl.close();