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

# Aula 35 – Estrutura de repetição `for` + manipulação do DOM

Exercício prático (curso da Udemy) usando o laço **`for`** para percorrer um array de objetos e **criar elementos HTML dinamicamente** com JavaScript.

## 🎯 Objetivo

A partir de uma lista de objetos (`tag` + `texto`), gerar automaticamente na página cada elemento HTML correspondente, sem escrever as tags manualmente no HTML.

## 🛠️ Tecnologias

- HTML5
- CSS3
- JavaScript (DOM API)

## 📁 Estrutura do projeto

```
Aula 35/
├── index.html
└── assets/
    ├── style.css
    └── js/
        └── main.js
```

## 📄 index.html

O HTML tem apenas uma `section` com a classe `container`. É dentro dela que o JavaScript vai inserir os elementos.

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="./assets/style.css">
    <title>Exercicio Udemy</title>
</head>
<body>
    <section class="container">
        <h1>Exercicio Udemy</h1>
    </section>
    <script src="./assets/js/main.js"></script>
</body>
</html>
```

## 💻 main.js

```javascript
const elementos = [
    {tag: 'P', texto: 'frase 1'},
    {tag: 'div', texto: 'frase 2'},
    {tag: 'footer', texto: 'frase 3'},
    {tag: 'section', texto: 'frase 4'},
];

const container = document.querySelector('.container');
const div = document.createElement('div');

for (let i = 0; i < elementos.length; i++) {
    let {tag, texto} = elementos[i];
    let tagCriada = document.createElement(tag);
    let textoCriado = document.createTextNode(texto);
    tagCriada.appendChild(textoCriado);
    div.appendChild(tagCriada);
}

container.appendChild(div);
```

## 🧠 Como funciona (passo a passo)

1. **Array de objetos**: `elementos` guarda quatro objetos, cada um com o nome da `tag` e o `texto` que ela vai exibir.
2. **Seleção do container**: `document.querySelector('.container')` pega a `section` que já existe no HTML.
3. **Criação da `div` principal**: `document.createElement('div')` cria uma `div` em memória, que vai agrupar todos os elementos gerados.
4. **Laço `for`**: percorre o array do índice `0` até o último (`i < elementos.length`). A cada volta:
   - **Desestruturação** (`let {tag, texto} = elementos[i]`) extrai `tag` e `texto` do objeto atual.
   - `createElement(tag)` cria o elemento com o nome da tag vindo do array.
   - `createTextNode(texto)` cria o nó de texto.
   - `appendChild(textoCriado)` coloca o texto dentro da tag criada.
   - `div.appendChild(tagCriada)` coloca a tag criada dentro da `div`.
5. **Inserção final**: `container.appendChild(div)` adiciona a `div` completa na página, uma única vez, fora do laço.

## 🖥️ Resultado no DOM

```html
<section class="container">
    <h1>Exercicio Udemy</h1>
    <div>
        <p>frase 1</p>
        <div>frase 2</div>
        <footer>frase 3</footer>
        <section>frase 4</section>
    </div>
</section>
```

## 📚 Conceitos praticados

- Estrutura de repetição `for` (inicialização, condição e incremento)
- Percorrer array com `length` e índice
- Array de objetos
- Desestruturação de objetos
- `querySelector`, `createElement`, `createTextNode` e `appendChild`
- Montar os elementos antes e inserir no DOM só no final

## ▶️ Como executar

1. Clone ou baixe o projeto.
2. Abra o `index.html` no navegador (ou use a extensão Live Server do VS Code).

---

Feito por **Kevyn Berbert dos Reis**, em estudo de Desenvolvimento Web Full Stack.
Montar os elementos antes e inserir no DOM só no final
▶️ Como executar
Clone ou baixe o projeto.
Abra o index.html no navegador (ou use a extensão Live Server do VS Code).

Feito por Kevyn Berbert dos Reis, em estudo de Desenvolvimento Web Full Stack.
