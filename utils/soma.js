function soma(a, b) {
    return a + b;
   }
   module.exports = soma;
   const soma = require('./utils/soma');
   console.log("Resultado:", soma(5, 7))