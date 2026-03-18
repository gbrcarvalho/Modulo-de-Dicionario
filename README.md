# Dictionary

![Coverage](https://img.shields.io/badge/coverage-100%25-brightgreen)

Um utilitário TypeScript leve para gerenciar dicionários de múltiplas páginas com busca flexível de strings — pesquise por prefixo, sufixo ou subsequência em uma ou em todas as páginas.

## Funcionalidades

- **Armazenamento em múltiplas páginas** — organize entradas em páginas nomeadas
- **Busca por prefixo** — encontre entradas que começam com uma string específica
- **Busca por sufixo** — encontre entradas que terminam com uma string específica
- **Busca por sequência** — encontre entradas que contêm uma substring em qualquer posição
- **`getMatches`** — combina as três estratégias com deduplicação automática
- **Busca local ou global** — consulte uma única página ou todas de uma vez
- **Operações CRUD** — obtenha, atualize (crie ou adicione) e exclua páginas
- **100% de cobertura de testes**

## Instalação

```bash
npm install
```

## Uso

```ts
import { Dictionary } from './dictionary'

const dict = new Dictionary([
  ['fruits', { value: 'Apple', key: 'apple', info: 'fruit' }, { value: 'Apricot', key: 'apricot', info: 'fruit' }],
  ['colors', { value: 'Blue', key: 'blue', info: 'color' }, { value: 'Green', key: 'green', info: 'color' }],
])

// Busca dentro de uma página específica
dict.findByPrefix('ap', 'fruits')     // [{ value: 'Apple', ... }, { value: 'Apricot', ... }]
dict.findBySuffix('ple', 'fruits')    // [{ value: 'Apple', ... }]
dict.findBySequence('ang', 'fruits')  // [{ value: 'Mango', ... }, { value: 'Orange', ... }]

// Busca em todas as páginas
dict.findByPrefix('b')   // [{ value: 'Banana', ... }, { value: 'Blue', ... }]
dict.getMatches('a')     // todas as entradas contendo 'a', deduplicadas

// Gerenciar páginas
dict.update('langs', [{ value: 'TypeScript', key: 'typescript', info: 'langs' }]) // criar
dict.update('langs', { value: 'Python', key: 'python', info: 'langs' })           // adicionar um item
dict.get('langs')    // obter uma página
dict.delete('langs') // remover uma página
```

## API

### `new Dictionary(pages)`

Constrói um dicionário a partir de um array de páginas. Cada página é uma tupla no formato `[pageName, ...entries]`.

### `findByPrefix(prefix, pageName?)`

Retorna todas as entradas cujo `key` começa com o prefixo fornecido. Passe um `pageName` para limitar a busca a uma página, ou omita para buscar em todas.

### `findBySuffix(suffix, pageName?)`

Retorna todas as entradas cujo `key` termina com o sufixo fornecido. Opcionalmente limitado a uma página.

### `findBySequence(sequence, pageName?)`

Retorna todas as entradas cujo `key` contém a substring fornecida. Opcionalmente limitado a uma página.

### `getMatches(query, pageName?)`

Executa as três estratégias de busca e retorna uma lista deduplicada de resultados. Opcionalmente limitado a uma página.

### `get(pageName)`

Retorna todas as entradas de uma página, ou `undefined` caso a página não exista.

### `update(pageName, entries)`

Cria a página se ela não existir, ou adiciona entradas a ela se já existir. Aceita uma única entrada ou um array de entradas.

### `delete(pageName)`

Remove uma página do dicionário.

## Executando os Testes

```bash
npm test
```

Os testes são escritos com Jest e cobrem todos os métodos públicos, incluindo casos de borda como páginas inexistentes, consultas vazias e deduplicação.

## Licença

MIT
