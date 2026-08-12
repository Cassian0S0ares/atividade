# Projeto 01 - DOM, funções e eventos

## Como executar
Abra `index.html` com Live Server ou normalmente com F5. Use o Console e a aba Elements do DevTools durante o desenvolvimento.

## Exercício 1 - Contador de intervenções
**Cenário:** a equipe de manutenção quer um contador simples para registrar quantas intervenções rápidas foram feitas durante um turno.

Implemente funções para incrementar, zerar e atualizar o contador visível. Conecte os botões por `addEventListener`. O valor mostrado na tela deve sempre refletir o estado guardado em JavaScript.

**Critério funcional:** registrar 3 intervenções deve exibir `3`; ao zerar, deve voltar para `0` sem recarregar a página.

## Exercício 2 - Registro de ocorrências
**Cenário:** durante a inspeção, o operador precisa registrar equipamento, prioridade e descrição de uma ocorrência.

Intercepte o `submit` do formulário com `preventDefault()`. Valide os campos, crie um objeto para a ocorrência, armazene-o no array e gere o item da lista pelo DOM. Depois de cadastrar, limpe os campos.

**Critério funcional:** dados válidos aparecem imediatamente na lista; dados incompletos geram uma mensagem clara e não são cadastrados.

## Exercício 3 - Conclusão e filtro
**Cenário:** a supervisão precisa distinguir rapidamente ocorrências abertas e concluídas sem recarregar a interface.

Adicione um botão `Concluir`/`Reabrir` a cada item. Use delegação de eventos na lista e altere o estado do objeto correspondente. Faça o filtro `Todos / Abertas / Concluídas` funcionar.

**Critério funcional:** a mudança de status e o filtro devem funcionar com qualquer quantidade de ocorrências criadas durante a sessão.

## Regras técnicas
- Não duplique lógica em vários listeners; extraia funções.
- Use `textContent` para inserir texto informado pelo usuário.
- Use nomes de variáveis e funções que expressem intenção.
- O Console não deve permanecer com erros não explicados.
