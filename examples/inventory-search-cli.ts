import * as readline from 'readline'
import { Dictionary } from '../src/dictionary'

// ─── Data ─────────────────────────────────────────────────────────────────────

const electronics = [
  { value: 'MacBook Pro 14"', key: 'macbook-pro-14', info: 'electronics' },
  { value: 'MacBook Air M2', key: 'macbook-air-m2', info: 'electronics' },
  { value: 'iPhone 15 Pro', key: 'iphone-15-pro', info: 'electronics' },
  { value: 'iPad Mini 6', key: 'ipad-mini-6', info: 'electronics' },
  { value: 'Sony WH-1000XM5', key: 'sony-wh-1000xm5', info: 'electronics' },
  { value: 'Samsung Galaxy S24', key: 'samsung-galaxy-s24', info: 'electronics' },
  { value: 'Dell XPS 15', key: 'dell-xps-15', info: 'electronics' },
  { value: 'Logitech MX Master 3', key: 'logitech-mx-master-3', info: 'electronics' },
]

const furniture = [
  { value: 'IKEA KALLAX Shelf', key: 'ikea-kallax-shelf', info: 'furniture' },
  { value: 'IKEA MALM Bed', key: 'ikea-malm-bed', info: 'furniture' },
  { value: 'Herman Miller Aeron', key: 'herman-miller-aeron', info: 'furniture' },
  { value: 'IKEA BILLY Bookcase', key: 'ikea-billy-bookcase', info: 'furniture' },
  { value: 'Standing Desk Pro', key: 'standing-desk-pro', info: 'furniture' },
  { value: 'Ergonomic Chair Lite', key: 'ergonomic-chair-lite', info: 'furniture' },
]

const clothing = [
  { value: 'Nike Air Max 90', key: 'nike-air-max-90', info: 'clothing' },
  { value: 'Nike Dri-FIT Tee', key: 'nike-dri-fit-tee', info: 'clothing' },
  { value: 'Levi\'s 501 Jeans', key: 'levis-501-jeans', info: 'clothing' },
  { value: 'Adidas Ultraboost 22', key: 'adidas-ultraboost-22', info: 'clothing' },
  { value: 'Patagonia Fleece Jacket', key: 'patagonia-fleece-jacket', info: 'clothing' },
  { value: 'Uniqlo Merino Sweater', key: 'uniqlo-merino-sweater', info: 'clothing' },
]

const dict = new Dictionary([
  ['electronics', ...electronics],
  ['furniture', ...furniture],
  ['clothing', ...clothing],
])

// ─── CLI ──────────────────────────────────────────────────────────────────────

const rl = readline.createInterface({ input: process.stdin, output: process.stdout })

const PAGES = ['electronics', 'furniture', 'clothing', 'all']
const SEARCH_MODES = ['prefix', 'suffix', 'sequence', 'any']

type SearchMode = 'prefix' | 'suffix' | 'sequence' | 'any'

function printBanner() {
  console.log('\n╔══════════════════════════════════╗')
  console.log('║     Product Inventory Search     ║')
  console.log('╚══════════════════════════════════╝')
  console.log('Search products by SKU prefix, suffix, or keyword.')
  console.log(`Categories: ${PAGES.slice(0, -1).join(', ')}`)
  console.log('Type "exit" at any prompt to quit.\n')
}

function printResults(query: string, mode: SearchMode, page?: string) {
  const scopeLabel = page && page !== 'all' ? `[${page}]` : 'all categories'

  let results: Array<{ value: string; key: string; info: string }>

  if (page && page !== 'all') {
    if (mode === 'prefix') results = dict.findByPrefix(query, page)
    else if (mode === 'suffix') results = dict.findBySuffix(query, page)
    else if (mode === 'sequence') results = dict.findBySequence(query, page)
    else results = dict.getMatches(query, page)
  } else {
    if (mode === 'prefix') results = dict.findByPrefix(query)
    else if (mode === 'suffix') results = dict.findBySuffix(query)
    else if (mode === 'sequence') results = dict.findBySequence(query)
    else results = dict.getMatches(query)
  }

  console.log(`\n  Results for "${query}" (mode: ${mode}) in ${scopeLabel}:`)

  if (results.length === 0) {
    console.log('  — No products found.\n')
    return
  }

  console.log(`  Found ${results.length} product(s):\n`)
  results.forEach((r, i) => {
    console.log(`  ${String(i + 1).padStart(2, '0')}. ${r.value}`)
    console.log(`      \x1b[2mSKU: ${r.key}  |  Category: ${r.info}\x1b[0m`)
  })
  console.log()
}

function askSearchMode(page: string) {
  rl.question(`Search mode (${SEARCH_MODES.join(' / ')}): `, (input) => {
    const mode = input.trim().toLowerCase()
    if (mode === 'exit') { console.log('Goodbye!'); rl.close(); return }
    if (!SEARCH_MODES.includes(mode)) {
      console.log(`  Unknown mode. Choose from: ${SEARCH_MODES.join(', ')}\n`)
      return askSearchMode(page)
    }
    askQuery(page, mode as SearchMode)
  })
}

function askQuery(page: string, mode: SearchMode) {
  rl.question('Enter search query (or "back" to restart, "exit" to quit): ', (input) => {
    const trimmed = input.trim().toLowerCase()
    if (trimmed === 'exit') { console.log('Goodbye!'); rl.close(); return }
    if (trimmed === 'back') { askPage(); return }
    if (!trimmed) { console.log('  Query cannot be empty.\n'); return askQuery(page, mode) }
    printResults(trimmed, mode, page)
    askQuery(page, mode)
  })
}

function askPage() {
  rl.question(`\nSelect a category (${PAGES.join(' / ')}): `, (input) => {
    const page = input.trim().toLowerCase()
    if (page === 'exit') { console.log('Goodbye!'); rl.close(); return }
    if (!PAGES.includes(page)) {
      console.log(`  Unknown category "${page}". Choose from: ${PAGES.join(', ')}`)
      return askPage()
    }
    askSearchMode(page)
  })
}

printBanner()
askPage()
