# 📚 Diário de Estudos: Desenvolvimento Web

Registro diário do que estou aprendendo no meu curso de Desenvolvedor Web.
Cada dia, uma nova seção, sempre com o mais recente no topo.

---

## 📅 03/12/2026

**O que aprendi hoje:**

- **Atribuição via desestruturação de objetos:** extrair valores de dentro de objetos para variáveis, inclusive de objetos aninhados (um objeto dentro de outro), sem precisar acessar propriedade por propriedade.
- **Estrutura de repetição `for`:** percorrer um array do início ao fim usando inicialização, condição e incremento, acessando cada item pelo índice.

**Exemplo 1: desestruturação de objeto aninhado**

```javascript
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

const { endereco: { rua, numero } } = pessoa;
console.log(rua, numero);
```

**Exemplo 2: `for` percorrendo um array**

```javascript
const pacientes = ["Rodolfo", "Maria", "João", "Estefane", "Priscila", "Gustavo", "Rafaela", "Kevyn"];

for (let i = 0; i < pacientes.length; i++) {
    console.log(`Numero ${i} paciente: ${pacientes[i]}`);
}
```

**Ponto de atenção:** o índice do array começa em `0`, então o primeiro paciente é o número 0.

**Tecnologias:** `JavaScript`

---
