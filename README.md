# CRUD com Node, React & MySQL

🚀 Projeto: CRUD com Node, React & MySQL

Este projeto é uma aplicação de gerenciamento de tarefas foi desenvolvido utilizando a stack Node.js, React e MySQL.

🛠 Tecnologias Utilizadas

Backend - Node.js
Express
MySQL2 (Driver)
Frontend - React
Axios (Consumo da API)
Banco de Dados- MySQL

⚙️ Pré-requisitos
Certifique-se de ter instalado em sua máquina:

Node.js
MySQL
Git

🚀 Como rodar o projeto
1. Clonar o repositório
Bash
git clone https://github.com/BarcelarDev/Crud.git

cd nome-do-projeto

2. Configurar o Banco de Dados
Crie o banco de dados no seu MySQL usando o script:

SQL
CREATE DATABASE nome_do_seu_banco;
-- Rode seu comando CREATE TABLE aqui...
Crie um arquivo .env na pasta api e configure suas variáveis de ambiente:

Plaintext
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=sua_senha
DB_DATABASE=nome_do_seu_banco

3. Rodar o Backend
Bash
cd api
npm install
npm start

4. Rodar o Frontend
Bash
cd ../frontend
npm install
npm start

📋 Funcionalidades
[ ] Listar itens (Read)
[ ] Adicionar novo item (Create)
[ ] Editar item existente (Update)
[ ] Remover item (Delete)

🤝 Autor
André Queiroz Barcelar - https://www.linkedin.com/in/barcelar/