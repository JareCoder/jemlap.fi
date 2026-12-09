// Tool search shared by the About explorer and the front page "Ask what I know" box.
// It runs in the browser, so keep it free of Astro imports.

/** Words that carry no meaning in a question like "Do you know Svelte?" */
const STOP_WORDS = new Set(
  `a about also am an and any anything are at be been can could did do does done ever experience
  experienced familiar for good had has have he him his how i in is it its jesse know knowledge
  known knows like me much my of on or please really skill skills some stuff tell that the there
  these thing things this those to tried try use used uses using we what which who will with work
  worked working works would you your`.split(/\s+/)
)

/** Lowercase search terms from a free-form question or search, without filler words */
export function questionTerms(question: string): string[] {
  return question
    .toLowerCase()
    .replace(/[?!,;:"“”'’()]/g, ' ')
    .split(/\s+/)
    .map((word) => word.replace(/\.+$/, ''))
    .filter((word) => word.length > 1 && !STOP_WORDS.has(word))
}

/** Words of a search text, plus the parts of words like "node.js", "ci/cd" or "self-hosting" */
function searchWords(text: string): string[] {
  const words = text.toLowerCase().split(/\s+/).filter(Boolean)
  return words.flatMap((word) => [word, ...word.split(/[./-]+/).filter(Boolean)])
}

/** The term and its singular forms, so "videos" finds "video" and "libraries" finds "library" */
function termForms(term: string): string[] {
  const forms = [term]
  if (term.length > 3 && term.endsWith('ies')) forms.push(term.slice(0, -3) + 'y')
  else if (term.length > 3 && term.endsWith('s') && !term.endsWith('ss')) {
    forms.push(term.slice(0, -1))
    if (term.endsWith('es') && term.length > 5) forms.push(term.slice(0, -2))
  }
  return forms
}

/** A term matches when a word of the text starts with it, so "ai" doesn't match "tailwind" */
function hasTerm(words: string[], term: string): boolean {
  const forms = termForms(term)
  return words.some((word) => forms.some((form) => word.startsWith(form)))
}

/** Whether every term matches the search text */
export function matchesAll(text: string, terms: string[]): boolean {
  const words = searchWords(text)
  return terms.every((term) => hasTerm(words, term))
}

export interface IndexedTool {
  name: string
  description: string
  category: string
  /** Lowercase name, description and keywords */
  text: string
}

/**
 * Tools that match the most terms, best first. Name matches rank above keyword matches,
 * so "react" lists React before the tools that only mention it, and a matching category
 * breaks ties, so "ai" lists the AI & LLMs card before Python.
 */
export function rankTools(tools: IndexedTool[], terms: string[]): IndexedTool[] {
  if (terms.length === 0) return []
  const scored = tools
    .map((tool) => {
      const name = tool.name.toLowerCase()
      const nameWords = searchWords(name)
      const words = searchWords(tool.text)
      const categoryWords = searchWords(tool.category)
      let matched = 0
      let score = 0
      for (const term of terms) {
        if (name === term) score += 6
        else if (hasTerm(nameWords, term)) score += 4
        else if (hasTerm(words, term)) score += 1
        else continue
        matched++
        if (hasTerm(categoryWords, term)) score += 2
      }
      return { tool, matched, score }
    })
    .filter((result) => result.matched > 0)
  const best = Math.max(0, ...scored.map((result) => result.matched))
  return scored
    .filter((result) => result.matched === best)
    .sort((a, b) => b.score - a.score)
    .map((result) => result.tool)
}
