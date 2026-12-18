# Circuito Cultural

Interface de agenda cultural fictícia para a cidade de Corrente, Piauí. Projeto acadêmico desenvolvido para a atividade prática de React da disciplina Programação para Internet II (ADS - IFPI).

## Integrantes

- Breno de Souza Guedes
- Marina Alves dos Santos
- Vinicius Vieira Romão 


## Descrição

O Circuito Cultural apresenta eventos fictícios de música, arte e encontro. A interface inclui cabeçalho, destaque visual, cartões reutilizáveis de eventos, filtragem local por categoria e rodapé com identificação dos integrantes. Os dados são estáticos e ficam em `src/dados/eventos.js`.

## Tecnologias

- React
- Vite
- JavaScript
- CSS

## Capturas de tela

### Cabeçalho

![Cabeçalho da interface](src/assets/Cabecalho.png)

### Cartões de eventos

![Cartões de eventos da interface](src/assets/Cards.png)

### Rodapé

![Rodapé da interface](src/assets/Rodape.png)

## Como executar

É necessário ter Node.js e npm instalados.

```bash
npm install
npm run dev
```

Abra no navegador o endereço local indicado pelo Vite no terminal (normalmente `http://localhost:5173`). Para gerar uma versão de produção, execute `npm run build`; para pré-visualizar a versão compilada, use `npm run preview`.

## Organização dos componentes

- `src/components/Cabecalho.jsx`: nome e apresentação da aplicação.
- `src/components/EventoCard.jsx`: componente reutilizável, recebe dados por props.
- `src/components/Rodape.jsx`: identificação dos integrantes.
- `src/dados/eventos.js`: seis registros fictícios e categorias.
- `src/App.jsx` e `src/App.css`: composição da página e estilos responsivos.

A interface não usa API, banco de dados, CRUD ou formulários funcionais. Os filtros são apenas uma interação local de apresentação feita com React.
