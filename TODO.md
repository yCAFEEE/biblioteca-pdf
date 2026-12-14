# TODO
Lista de ideias que serão implementadas no futuro.

## Arquivos
- [ ] Novos dados de um arquivo como **tamanho**, **data e hora de upload** e **categorias**.
- [ ] Visualizador de pdfs.
- [ ] Alterar modo de visualização de arquivos em grid ou em lista.

## Categorias
- [ ] Cada arquivo pode ter várias categorias criadas pelo próprio usuário.
- [ ] Filtragem de arquivos por categoria.

## Refatoração
- [ ] Separar componentes de interface do Home.jsx.
- [ ] Separar chamadas da API em arquivos de serviços.

## Persistência de dados
- [ ] Adicionar um banco de dados para armazenar metadados dos arquivos como **nome**, **quantidade de páginas**, **data e hora de upload**, **tamanho**, **localização no disco** e **categorias**.
- [ ] Configurar PostgreSQL usando Docker.
- [ ] Adaptar operações de upload, exclusão e renomeação para atualizar os registros no banco de dados.
