/**
 * generateWeakPracticeSnippet(weakChars)
 *
 * Deterministic, no-AI snippet generator.
 * Picks a template that naturally uses the user's weak characters most.
 *
 * Strategy:
 *   1. Score every template by how many of the weak chars appear in it.
 *   2. Return the highest-scoring template.
 *   3. If no template scores > 0 (very unusual weak chars), return a fallback.
 *
 * Templates are real JS code — no nonsense, proper indentation, 2-6 lines.
 * Each template is tagged with the characters it exercises heavily.
 */

const TEMPLATES = [
  {
    chars: ['{', '}', ';', '(', ')'],
    code: `function greet(name) {\n  console.log("Hello, " + name);\n}`,
  },
  {
    chars: ['{', '}', ';', '(', ')', 'i', 'f'],
    code: `function check(x) {\n  if (x > 0) {\n    return true;\n  }\n  return false;\n}`,
  },
  {
    chars: ['=', '>', ';', '(', ')', '{', '}'],
    code: `const double = (n) => {\n  return n * 2;\n};\n\nconst result = double(5);`,
  },
  {
    chars: ['.', '(', ')', ';', '[', ']'],
    code: `const items = [1, 2, 3];\nconst doubled = items.map(n => n * 2);\nconsole.log(doubled);`,
  },
  {
    chars: ['"', "'", ';', '+', '(', ')'],
    code: `const name = "World";\nconst msg = "Hello, " + name + "!";\nconsole.log(msg);`,
  },
  {
    chars: ['{', '}', ':', ',', '"'],
    code: `const user = {\n  name: "Alice",\n  age: 30,\n  active: true,\n};`,
  },
  {
    chars: ['[', ']', ',', ';', '='],
    code: `const nums = [1, 2, 3, 4, 5];\nconst sum = nums.reduce((a, b) => a + b, 0);`,
  },
  {
    chars: ['?', ':', ';', '=', '(', ')'],
    code: `const isEven = (n) => n % 2 === 0;\nconst label = isEven(4) ? "even" : "odd";\nconsole.log(label);`,
  },
  {
    chars: ['(', ')', '{', '}', ';', 'r', 'e'],
    code: `function add(a, b) {\n  return a + b;\n}\n\nconst total = add(3, 7);`,
  },
  {
    chars: ['<', '>', '=', '!', ';', '(', ')'],
    code: `function clamp(val, min, max) {\n  if (val < min) return min;\n  if (val > max) return max;\n  return val;\n}`,
  },
  {
    chars: ['{', '}', ';', '(', ')', '.', 'l'],
    code: `const nums = [3, 1, 4, 1, 5];\nnums.sort((a, b) => a - b);\nconsole.log(nums[0]);`,
  },
  {
    chars: ['`', '$', '{', '}', ';', '(', ')'],
    code: `const name = "Dev";\nconst age = 25;\nconsole.log(\`Name: \${name}, Age: \${age}\`);`,
  },
]

const FALLBACK = `function run() {\n  const x = 10;\n  console.log(x);\n}`

/**
 * @param {string[]} weakChars - array of single characters, e.g. ['{', ';', '(']
 * @returns {string} - a code snippet string
 */
export function generateWeakPracticeSnippet(weakChars) {
  if (!weakChars || weakChars.length === 0) return FALLBACK

  const weakSet = new Set(weakChars)

  // Score each template: count how many weak chars appear in it
  let bestScore    = -1
  let bestTemplate = null

  for (const tpl of TEMPLATES) {
    // Primary score: how many of the weak chars this template exercises
    const primaryScore = tpl.chars.filter(c => weakSet.has(c)).length

    // Secondary score: raw frequency of weak chars in the actual code string
    // This breaks ties between templates with the same primaryScore
    let freqScore = 0
    for (const ch of tpl.code) {
      if (weakSet.has(ch)) freqScore++
    }

    const totalScore = primaryScore * 100 + freqScore

    if (totalScore > bestScore) {
      bestScore    = totalScore
      bestTemplate = tpl
    }
  }

  return bestScore > 0 ? bestTemplate.code : FALLBACK
}
