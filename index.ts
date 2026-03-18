import { Dictionary } from './src/dictionary'

const fruits = [
  { value: 'Apple', key: 'apple', info: 'fruit' },
  { value: 'Apricot', key: 'apricot', info: 'fruit' },
  { value: 'Banana', key: 'banana', info: 'fruit' },
  { value: 'Cherry', key: 'cherry', info: 'fruit' },
  { value: 'Grape', key: 'grape', info: 'fruit' },
  { value: 'Lemon', key: 'lemon', info: 'fruit' },
  { value: 'Mango', key: 'mango', info: 'fruit' },
  { value: 'Orange', key: 'orange', info: 'fruit' },
  { value: 'Peach', key: 'peach', info: 'fruit' },
  { value: 'Pear', key: 'pear', info: 'fruit' },
  { value: 'Pineapple', key: 'pineapple', info: 'fruit' },
  { value: 'Strawberry', key: 'strawberry', info: 'fruit' },
  { value: 'Watermelon', key: 'watermelon', info: 'fruit' },
]

const colors = [
  { value: 'Blue', key: 'blue', info: 'color' },
  { value: 'Green', key: 'green', info: 'color' },
  { value: 'Red', key: 'red', info: 'color' },
  { value: 'Orange', key: 'orange', info: 'color' },
  { value: 'Purple', key: 'purple', info: 'color' },
  { value: 'Violet', key: 'violet', info: 'color' },
  { value: 'Yellow', key: 'yellow', info: 'color' },
]

const dict = new Dictionary([
  ['fruits', ...fruits],
  ['colors', ...colors],
])

console.log(dict.getMatches('or'))
