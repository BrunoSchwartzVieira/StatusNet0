StatusNet — Monitor de Rede e Inventariador de Dispositivos

O StatusNet é um sistema simples e eficiente para monitoramento básico de rede e inventário de dispositivos.
Ele permite registrar equipamentos, testar sua conectividade via ping e visualizar um histórico de testes, servindo como ferramenta de apoio para administradores de rede e laboratórios de TI.

Arquitetura do Projeto

O projeto é dividido em três partes principais:

1. Backend (server/)

API REST construída em Node.js + Express, com conexão ao MySQL.
Funcionalidades:

CRUD completo de dispositivos

Teste de conectividade via ping

Registro de logs de testes

Histórico de testes por dispositivo

2. Banco de Dados (database/)

Contém:

schema.sql — script de criação das tabelas

Diagramas/modelagens 

Tabelas principais:

devices: inventário dos dispositivos monitorados

tests: registros dos testes de conectividade

3. Front-End Web (web/)

Interface HTML/JS simples para:

Listagem de dispositivos

Cadastro rápido

Estrutura de Diretórios
StatusNet/
 ├── server/
 │   ├── index.js
 │   ├── db.js
 │   ├── package.json
 │   └── routes/
 │       ├── devices.js
 │       └── tests.js
 │
 ├── database/
 │   └── schema.sql
 │
 ├── web/
 │   └── index.html
 │
 └── README.md

Modelagem do Banco de Dados
Tabela: devices
Campo	Tipo	Descrição
id	INT PK AI	Identificador
name	VARCHAR(150)	Nome do dispositivo
ip_address	VARCHAR(45)	Endereço IP
type	VARCHAR(50)	Tipo do dispositivo
created_at	TIMESTAMP	Data de cadastro
Tabela: tests
Campo	Tipo	Descrição
id	INT PK AI	Identificador
device_id	INT (FK)	Ref. ao dispositivo
status	ENUM('up','down')	Resultado
latency	DOUBLE	Latência do ping
timestamp	TIMESTAMP	Data do teste

Rotas da API

Devices
Método	Rota	Descrição
GET	/devices	Lista todos os dispositivos
GET	/devices/:id	Busca dispositivo específico
POST	/devices	Cadastra novo dispositivo
PUT	/devices/:id	Atualiza dispositivo
DELETE	/devices/:id	Remove dispositivo
Tests
Método	Rota	Descrição
POST	/devices/:id/test	Teste de ping em tempo real
GET	/devices/:id/tests	Histórico de testes

Como Executar o Projeto
1. Instalar dependências do servidor
cd server
npm install

2. Configurar o banco de dados

Crie um banco chamado monitor_db (ou altere em db.js).

Execute o script:

mysql -u root -p monitor_db < database/schema.sql

3. Iniciar o backend
npm start


Servidor rodará em:

http://localhost:3000

Executar o Front-end (web/)

Basta abrir o arquivo:

web/index.html


No navegador (Chrome, Firefox etc.)

O front já está conectado ao backend.

Objetivo do Projeto

O StatusNet foi desenvolvido como projeto final de disciplina, com foco em:

Monitoramento básico de rede

Inventário de dispositivos

Testes práticos entre cliente e servidor

Desenvolvimento full-stack (web + API + banco)

Demonstração em pitch final


Autores:

Bruno Henrique
Laerte
Nathan
