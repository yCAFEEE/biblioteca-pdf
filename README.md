# 📚 Biblioteca PDF
Projeto com a ideia de facilitar a organização de arquivos PDF em um único site e localmente.

Na aplicação, são listados todos os arquivos com a extensão `.pdf` que estão no caminho `client/public/pdfDir/`. A interface permite o gerenciamento desses arquivos, sendo possível adicionar, renomear e deletar diretamente pelo frontend.

## Instalação e uso
### Dependências
Para executar o projeto é necessário ter instalado:
```
node (20.19.5 ou superior)
npm (10.8.2 ou superior)
Java (21.0.11 ou superior)
maven (3.9.16 ou superior)
Docker (29.10.2 ou superior)
```
### Uso
Antes de iniciar o frontend, é necessário instalar executar o comando `npm install` dentro da pasta `client/` para instalar todas as dependências encontradas no arquivo `package.json`.

É necessário criar um arquivo `.env` na raiz do projeto antes de executá-lo. O arquivo `.env` precisa ter as variáveis `POSTGRES_PORT`, `POSTGRES_USER`, `POSTGRES_DB` e `POSTGRES_PASS` para serem usadas no banco de dados. Estrutura recomendada do arquivo `.env`:
```
POSTGRES_PORT=(Porta do PostgreSQL, recomenda-se 5433)
POSTGRES_USER=(Nome de usuário do PostgreSQL)
POSTGRES_DB=(Nome do banco de dados)
POSTGRES_PASS=(Senha para o banco de dados)
```

#### Frontend 
Para iniciar o frontend, é necessário usar o comando `npm run dev` dentro da pasta `client/`. Após isso, a url `http://localhost:5173/` poderá ser acessada.

#### Dados
É necessário iniciar o banco de dados antes de usar o sistema, isso é feito usando o Docker e o Docker Compose. Para iniciar o banco use o comando `docker compose up -d` dentro da pasta raiz do projeto, após isso o PostgreSQL poderá ser acessado com credenciais configuradas no arquivo `.env`.

#### Backend
Para iniciar o backend, é necessário usar o comando `mvn spring-boot:run` dentro da pasta `server/`. Após isso, a url `http://localhost:8080/` poderá ser acessada e será possível fazer a comunicação com o frontend.

## Ferramentas usadas
- **Frontend:** React (JavaScript) e CSS
- **Backend:** Spring Boot e Spring Data JPA (Java)
- **Banco de dados:** PostgreSQL
- **Infraestrutura:** Docker e Docker Compose
