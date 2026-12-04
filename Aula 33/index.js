//Atribuição via desestruturação de OBJETOS

const pessoa = {
    nome: 'Fabio',
    sobrenome: 'Ribeiro',
    idade: 24,
    endereco: {
        rua: 'Avenida Brasil',
        bairro: 'Castanhola',
        numero: 2255
    }
};

//Atribuição via desestruturação de OBJETOS
const {endereco: {rua, numero}} = pessoa;
console.log(rua, numero);