# Calculadora de Operações Básicas (Front-end)

## Descrição do Projeto

Este projeto simples é uma **calculadora web** interativa que realiza operações matemáticas básicas (adição, subtração, multiplicação e divisão) em tempo real. Ele foi desenvolvido como um exercício acadêmico focado na **manipulação do DOM** e na criação de interações dinâmicas sem a necessidade de recarregar a página.

O projeto demonstra a integração completa das três tecnologias fundamentais do desenvolvimento web:

* **HTML:** Estrutura básica para os campos de entrada (`<input>`) e o seletor de operações (`<select>`).
* **CSS:** Estilização básica para organizar os elementos na página.
* **JavaScript:** Lógica principal que captura as entradas do usuário, realiza o cálculo e atualiza o resultado na tela imediatamente.

## Tecnologias Utilizadas

| Categoria | Tecnologia | Detalhes no Projeto |
| :--- | :--- | :--- |
| **Estrutura** | HTML5 | Elementos de formulário (`<input>`, `<select>`) para entrada de dados. |
| **Estilo** | CSS3 | Estilização por ID (`#numero1`, `#operaçao`). |
| **Interação** | **JavaScript** | Uso de *Event Listeners* (`change`, `keyup`) para interatividade em tempo real e manipulação direta do DOM (`.innerHTML`). |

## Funcionalidades Principais

* **Cálculo em Tempo Real:** O resultado da operação é atualizado instantaneamente assim que o usuário digita um número ou muda a operação.
* **Operações Básicas:** Suporte para somar, subtrair, multiplicar e dividir.
* **Validação Simples:** A função de cálculo verifica se os campos de entrada estão vazios antes de tentar realizar a operação.
* **Conversão de Dados:** O JavaScript utiliza a função `parseInt()` para garantir que os valores de texto dos inputs sejam tratados como números.

## Como Visualizar e Executar

Este é um projeto **Front-end puro** e não requer comandos de servidor.

1.  **Clone o Repositório:**
    ```bash
    git clone https://github.com/keykke/calculadora-basica-em-HTML.git 
    cd calculadora-simples-html
    ```
2.  **Abrir no Navegador:**
    Abra a pasta clonada e clique duas vezes no arquivo **`index.html`** para visualizar a calculadora em qualquer navegador (Chrome, Firefox, Edge, etc.).

---

## Status do Projeto

✅ **Concluído**