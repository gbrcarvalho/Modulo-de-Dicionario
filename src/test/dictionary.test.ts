import { Dictionary } from '../dictionary'

// ─── Dictionary ──────────────────────────────────────────────────────────────

describe('Dictionary', () => {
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

  it('finds by prefix on a specific page', () => {
    const results = dict.findByPrefix('ap', 'fruits')
    expect(results.map((w) => w.value)).toEqual(['Apple', 'Apricot'])
  })

  it('finds by suffix on a specific page', () => {
    const results = dict.findBySuffix('ple', 'fruits')
    expect(results.map((w) => w.value)).toEqual(['Apple', 'Pineapple'])
  })

  it('finds by sequence on a specific page', () => {
    const results = dict.findBySequence('ang', 'fruits')
    expect(results.map((w) => w.value)).toEqual(['Mango', 'Orange'])
  })

  it('find by every way on a specific page', () => {
    const results = dict.getMatches('nan', 'fruits')
    expect(results.map((w) => w.value)).toEqual(['Banana'])
  })

  it('returns empty array finding by prefix on a page that is not on the dictionary', () => {
    const results = dict.findByPrefix('', 'names')
    expect(results).toEqual([])
  })

  it('returns empty array finding by suffix on a page that is not on the dictionary', () => {
    const results = dict.findBySuffix('', 'names')
    expect(results).toEqual([])
  })

  it('returns empty array finding by sequence on a page that is not on the dictionary', () => {
    const results = dict.findBySequence('', 'names')
    expect(results).toEqual([])
  })

  it('returns empty array finding by every way on a page that is not on the dictionary', () => {
    const results = dict.getMatches('', 'names')
    expect(results).toEqual([])
  })

  it('find by every way on a specific page', () => {
    const results = dict.getMatches('nan', 'fruits')
    expect(results.map((w) => w.value)).toEqual(['Banana'])
  })

  it('finds by prefix on all pages when no pageName given', () => {
    const results = dict.findByPrefix('b')
    expect(results.map((w) => w.value)).toEqual(['Banana', 'Blue'])
  })

  it('finds by suffix on all pages when no pageName given', () => {
    const results = dict.findBySuffix('ple')
    expect(results.map((w) => w.value)).toEqual(['Apple', 'Pineapple', 'Purple'])
  })

  it('finds by sequence on all pages when no pageName given', () => {
    const results = dict.findBySequence('ang')
    expect(results.map((w) => w.value)).toEqual(['Mango', 'Orange', 'Orange'])
  })

  it('find by every way on all pages when no pageName given', () => {
    const results = dict.getMatches('a')
    console.log(results)
    expect(results.map((w) => w.value)).toEqual(['Apple', 'Apricot', 'Banana', 'Grape', 'Mango', 'Orange', 'Peach', 'Pear', 'Pineapple', 'Strawberry', 'Watermelon', 'Orange'])
  })

  it('deduplicates prefix and sequence matches', () => {
    const results = dict.getMatches('apple', 'fruits')
    const apples = results.filter((w) => w.value === 'Apple')
    expect(apples).toHaveLength(1)
  })

  it('returns empty array for no matches', () => {
    const results = dict.getMatches('zzz', 'fruits')
    expect(results).toHaveLength(0)
  })

  it('update sets a new page when the key doesnt exist', () => {
    const pageName = 'langs'
    const page = [
      { value: 'JavaScript', key: 'javascript', info: 'langs' },
      { value: 'TypeScript', key: 'typescript', info: 'langs' },
    ]

    dict.update(pageName, page)

    const results = dict.get('langs') as Array<{ value: string, key: string, info: string }>
    expect(results).toBeInstanceOf(Array)
    expect(results.map((w) => w.value)).toEqual(['JavaScript', 'TypeScript'])

    dict.delete('langs')
  })

  it('update appends a single word to an existing page when the key already exists', () => {
    const pageName = 'langs'
    const page = [
      { value: 'JavaScript', key: 'javascript', info: 'langs' },
      { value: 'TypeScript', key: 'typescript', info: 'langs' },
    ]
    const moreLanguages = { value: 'Python', key: 'python', info: 'langs' }

    dict.update(pageName, page)
    dict.update(pageName, moreLanguages)

    const results = dict.get('langs') as Array<{ value: string, key: string, info: string }>
    expect(results).toBeInstanceOf(Array)
    expect(results.map((w) => w.value)).toEqual(['JavaScript', 'TypeScript', 'Python'])

    dict.delete('langs')
  })

  it('update appends to an existing page when the key already exists', () => {
    const pageName = 'langs'
    const page = [
      { value: 'JavaScript', key: 'javascript', info: 'langs' },
      { value: 'TypeScript', key: 'typescript', info: 'langs' },
    ]
    const moreLanguages = [
      { value: 'Python', key: 'python', info: 'langs' },
      { value: 'C', key: 'c', info: 'langs' },
    ]

    dict.update(pageName, page)
    dict.update(pageName, moreLanguages)

    const results = dict.get('langs') as Array<{ value: string, key: string, info: string }>
    expect(results).toBeInstanceOf(Array)
    expect(results.map((w) => w.value)).toEqual(['JavaScript', 'TypeScript', 'Python', 'C'])

    dict.delete('langs')
  })
})
