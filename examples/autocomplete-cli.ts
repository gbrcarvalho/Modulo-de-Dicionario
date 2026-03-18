import * as readline from 'readline'
import { Dictionary } from '../src/dictionary'

// ─── Data ─────────────────────────────────────────────────────────────────────

const commands = [
  { value: 'git commit', key: 'git commit', info: 'vcs' },
  { value: 'git push', key: 'git push', info: 'vcs' },
  { value: 'git pull', key: 'git pull', info: 'vcs' },
  { value: 'git status', key: 'git status', info: 'vcs' },
  { value: 'git log', key: 'git log', info: 'vcs' },
  { value: 'git branch', key: 'git branch', info: 'vcs' },
  { value: 'git checkout', key: 'git checkout', info: 'vcs' },
  { value: 'git merge', key: 'git merge', info: 'vcs' },
  { value: 'git stash', key: 'git stash', info: 'vcs' },
  { value: 'git rebase', key: 'git rebase', info: 'vcs' },
]

const npmCommands = [
  { value: 'npm install', key: 'npm install', info: 'npm' },
  { value: 'npm run build', key: 'npm run build', info: 'npm' },
  { value: 'npm run test', key: 'npm run test', info: 'npm' },
  { value: 'npm run dev', key: 'npm run dev', info: 'npm' },
  { value: 'npm publish', key: 'npm publish', info: 'npm' },
  { value: 'npm update', key: 'npm update', info: 'npm' },
  { value: 'npm uninstall', key: 'npm uninstall', info: 'npm' },
  { value: 'npm outdated', key: 'npm outdated', info: 'npm' },
]

const dict = new Dictionary([
  ['vcs', ...commands],
  ['npm', ...npmCommands],
])

// ─── CLI ──────────────────────────────────────────────────────────────────────

const rl = readline.createInterface({ input: process.stdin, output: process.stdout })

const PAGES = ['vcs', 'npm', 'all']

function printBanner() {
  console.log('\n╔══════════════════════════════╗')
  console.log('║     Autocomplete CLI Demo    ║')
  console.log('╚══════════════════════════════╝')
  console.log('Type a partial command to get suggestions.')
  console.log('Commands are grouped into pages: vcs, npm')
  console.log('Type "exit" to quit.\n')
}

function printSuggestions(query: string, page?: string) {
  const results = page && page !== 'all'
    ? dict.getMatches(query, page)
    : dict.getMatches(query)

  if (results.length === 0) {
    console.log('  (no suggestions found)\n')
    return
  }

  console.log(`\n  Suggestions for "${query}"${page && page !== 'all' ? ` in [${page}]` : ' across all pages'}:`)
  results.forEach((r, i) => {
    console.log(`  ${i + 1}. ${r.value}  \x1b[2m[${r.info}]\x1b[0m`)
  })
  console.log()
}

function askPage() {
  rl.question(`Select a page (${PAGES.join(' / ')}): `, (page) => {
    const trimmed = page.trim().toLowerCase()
    if (!PAGES.includes(trimmed)) {
      console.log(`  Unknown page "${trimmed}". Choose from: ${PAGES.join(', ')}\n`)
      return askPage()
    }
    askQuery(trimmed)
  })
}

function askQuery(page: string) {
  rl.question('Enter query (or "back" to change page, "exit" to quit): ', (input) => {
    const trimmed = input.trim().toLowerCase()
    if (trimmed === 'exit') {
      console.log('Goodbye!')
      rl.close()
      return
    }
    if (trimmed === 'back') {
      askPage()
      return
    }
    printSuggestions(trimmed, page)
    askQuery(page)
  })
}

printBanner()
askPage()
