const soma = require('./utils/soma');
const sub = require('./utils/subtracao');
const mult = require('./utils/multiplicacao');

const chalk = require('chalk');
console.log(chalk.green('Servidor iniciado com sucesso!'));

console.log("Resultado:", soma(5, 7));

const a = 10;
const b = 4;

// const a = Number(process.argv[2]);
// const b = Number(process.argv[3]);
console.log("Soma:", a + b);



