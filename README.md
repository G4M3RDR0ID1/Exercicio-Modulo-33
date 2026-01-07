# Restaurante – Micro Frontends

## Descrição do Projeto
Este projeto foi desenvolvido com o objetivo de aplicar os conceitos de **Micro Frontends**, dividindo uma aplicação web em múltiplas aplicações independentes e integrando-as por meio de uma aplicação container.

A arquitetura utiliza **React** e **Webpack Module Federation** para simular um cenário real de desenvolvimento distribuído e escalável.

---

## Estrutura do Projeto

O projeto está organizado como um **monorepo**, contendo três aplicações independentes:

```
restaurante-mfe/
├── container/
├── menu/
└── order/
```

### Aplicações

- **Container**  
  Aplicação principal responsável por integrar os micros.

- **Menu (Micro Cardápio)**  
  Exibe a lista de pratos disponíveis para pedido.

- **Order (Micro Pedido)**  
  Exibe os itens adicionados ao pedido pelo usuário.

Cada aplicação possui seu próprio `package.json` e pode ser executada de forma independente.

---

## Funcionalidades

### Micro Cardápio (Menu)
- Lista estática de pratos
- Exibe nome e descrição
- Botão **“Adicionar ao pedido”**
- Dispara evento global ao adicionar um prato

### Micro Pedido (Order)
- Mantém estado local dos itens selecionados
- Escuta evento global enviado pelo menu
- Atualiza automaticamente a lista do pedido
- Exibe mensagem quando não há itens

### Container
- Importa os micros dinamicamente
- Utiliza `React.lazy` e `Suspense`
- Integra as aplicações em uma única interface

---

## Como Rodar o Projeto

Cada aplicação deve ser executada em um terminal separado.

### Rodar o Micro Menu
```bash
cd menu
npm install
npm start
```

Disponível em:  
http://localhost:3001

---

### Rodar o Micro Order
```bash
cd order
npm install
npm start
```

Disponível em:  
http://localhost:3002

---

### Rodar o Container
```bash
cd container
npm install
npm start
```

Aplicação completa disponível em:  
http://localhost:3000

---

## Integração com Module Federation

A integração entre as aplicações é feita utilizando **Webpack Module Federation**.

- O micro **Menu** expõe seu componente principal através do arquivo `remoteEntry.js`
- O micro **Order** também expõe seu componente principal
- O **Container** importa esses micros como remotes
- As dependências **React** e **React DOM** são compartilhadas entre as aplicações para evitar duplicação

---

## Comunicação entre os Micros

A comunicação entre os micros é feita por meio de **eventos globais do navegador**.

Quando um prato é adicionado no menu:

```javascript
window.dispatchEvent(
  new CustomEvent("add-dish", { detail: dish })
);
```

O micro Order escuta esse evento:

```javascript
window.addEventListener("add-dish", handleAdd);
```

Dessa forma, o pedido é atualizado sem acoplamento direto entre as aplicações.

---

## Tecnologias Utilizadas

- React
- JavaScript
- Webpack 5
- Webpack Module Federation
- Babel
- Webpack Dev Server
- CSS tradicional

---

## Organização do Código

- Cada micro possui responsabilidade única
- Componentes organizados por pasta
- CSS separado por aplicação
- Código comentado e limpo
- Sem dependências externas desnecessárias

---

## Objetivo de Aprendizado

Este projeto foi desenvolvido para fins educacionais, praticando:

- Arquitetura de Micro Frontends
- Integração com Module Federation
- Comunicação entre aplicações independentes
- Organização de código e boas práticas com React

---

## Autor

Projeto desenvolvido por **Lucas Lana** como atividade prática do curso.
