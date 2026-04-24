/**
 * SNIPPETS
 * Expanded from 5 to 20 snippets.
 * Each has: id, label, language, difficulty (easy|medium|hard), category, code
 */
export const SNIPPETS = [
  // ── EASY ──────────────────────────────────────────────────
  {
    id: 'handleClick',
    label: 'Event Handler',
    language: 'JavaScript',
    difficulty: 'easy',
    category: 'functions',
    code: `const handleClick = () => {\n  console.log("Hello World");\n};`,
  },
  {
    id: 'arrayMethods',
    label: 'Array Methods',
    language: 'JavaScript',
    difficulty: 'easy',
    category: 'arrays',
    code: `const evens = numbers\n  .filter(n => n % 2 === 0)\n  .map(n => n * 2);`,
  },
  {
    id: 'ternary',
    label: 'Ternary',
    language: 'JavaScript',
    difficulty: 'easy',
    category: 'basics',
    code: `const age = 20;\nconst label = age >= 18 ? "adult" : "minor";\nconsole.log(label);`,
  },
  {
    id: 'objDestructure',
    label: 'Destructuring',
    language: 'JavaScript',
    difficulty: 'easy',
    category: 'basics',
    code: `const user = { name: "Alice", age: 30 };\nconst { name, age } = user;\nconsole.log(name, age);`,
  },
  {
    id: 'templateLiteral',
    label: 'Template Literal',
    language: 'JavaScript',
    difficulty: 'easy',
    category: 'strings',
    code: `const name = "World";\nconst greeting = \`Hello, \${name}!\`;\nconsole.log(greeting);`,
  },

  // ── MEDIUM ────────────────────────────────────────────────
  {
    id: 'reactComponent',
    label: 'useState Hook',
    language: 'React',
    difficulty: 'medium',
    category: 'react',
    code: `const [count, setCount] = useState(0);\n\nconst increment = () => {\n  setCount(prev => prev + 1);\n};`,
  },
  {
    id: 'useEffect',
    label: 'useEffect Hook',
    language: 'React',
    difficulty: 'medium',
    category: 'react',
    code: `useEffect(() => {\n  document.title = \`Count: \${count}\`;\n  return () => {\n    document.title = "App";\n  };\n}, [count]);`,
  },
  {
    id: 'promiseChain',
    label: 'Promise Chain',
    language: 'JavaScript',
    difficulty: 'medium',
    category: 'async',
    code: `fetch("/api/data")\n  .then(res => res.json())\n  .then(data => console.log(data))\n  .catch(err => console.error(err));`,
  },
  {
    id: 'spreadOp',
    label: 'Spread Operator',
    language: 'JavaScript',
    difficulty: 'medium',
    category: 'arrays',
    code: `const a = [1, 2, 3];\nconst b = [4, 5, 6];\nconst merged = [...a, ...b];\nconsole.log(merged);`,
  },
  {
    id: 'objSpread',
    label: 'Object Spread',
    language: 'JavaScript',
    difficulty: 'medium',
    category: 'basics',
    code: `const defaults = { theme: "dark", lang: "en" };\nconst config = { ...defaults, lang: "fr" };\nconsole.log(config);`,
  },
  {
    id: 'reduceSum',
    label: 'Reduce',
    language: 'JavaScript',
    difficulty: 'medium',
    category: 'arrays',
    code: `const nums = [1, 2, 3, 4, 5];\nconst sum = nums.reduce((acc, n) => acc + n, 0);\nconsole.log(sum);`,
  },
  {
    id: 'switchCase',
    label: 'Switch Case',
    language: 'JavaScript',
    difficulty: 'medium',
    category: 'basics',
    code: `switch (status) {\n  case "ok":\n    return 200;\n  case "notFound":\n    return 404;\n  default:\n    return 500;\n}`,
  },

  // ── HARD ──────────────────────────────────────────────────
  {
    id: 'asyncFetch',
    label: 'Async/Await',
    language: 'JavaScript',
    difficulty: 'hard',
    category: 'async',
    code: `async function fetchData(url) {\n  try {\n    const res = await fetch(url);\n    const data = await res.json();\n    return data;\n  } catch (err) {\n    console.error(err);\n  }\n}`,
  },
  {
    id: 'customHook',
    label: 'Custom Hook',
    language: 'React',
    difficulty: 'hard',
    category: 'react',
    code: `function useLocalStorage(key, initial) {\n  const [value, setValue] = useState(() => {\n    return JSON.parse(localStorage.getItem(key)) ?? initial;\n  });\n  useEffect(() => {\n    localStorage.setItem(key, JSON.stringify(value));\n  }, [key, value]);\n  return [value, setValue];\n}`,
  },
  {
    id: 'debounce',
    label: 'Debounce',
    language: 'JavaScript',
    difficulty: 'hard',
    category: 'functions',
    code: `function debounce(fn, delay) {\n  let timer;\n  return (...args) => {\n    clearTimeout(timer);\n    timer = setTimeout(() => fn(...args), delay);\n  };\n}`,
  },
  {
    id: 'promiseAll',
    label: 'Promise.all',
    language: 'JavaScript',
    difficulty: 'hard',
    category: 'async',
    code: `async function loadAll(urls) {\n  const results = await Promise.all(\n    urls.map(url => fetch(url).then(r => r.json()))\n  );\n  return results;\n}`,
  },
  {
    id: 'currying',
    label: 'Currying',
    language: 'JavaScript',
    difficulty: 'hard',
    category: 'functions',
    code: `const multiply = (a) => (b) => a * b;\nconst double = multiply(2);\nconst triple = multiply(3);\nconsole.log(double(5), triple(5));`,
  },
  {
    id: 'useReducer',
    label: 'useReducer',
    language: 'React',
    difficulty: 'hard',
    category: 'react',
    code: `function reducer(state, action) {\n  switch (action.type) {\n    case "inc": return { count: state.count + 1 };\n    case "dec": return { count: state.count - 1 };\n    default: return state;\n  }\n}`,
  },
  {
    id: 'memoCallback',
    label: 'useMemo',
    language: 'React',
    difficulty: 'hard',
    category: 'react',
    code: `const sorted = useMemo(() => {\n  return [...items].sort((a, b) => a.name.localeCompare(b.name));\n}, [items]);`,
  },
  {
    id: 'closure',
    label: 'Closure',
    language: 'JavaScript',
    difficulty: 'hard',
    category: 'functions',
    code: `function makeCounter(start = 0) {\n  let count = start;\n  return {\n    inc: () => ++count,\n    dec: () => --count,\n    get: () => count,\n  };\n}`,
  },
]

export const DIFFICULTIES = ['all', 'easy', 'medium', 'hard']
export const CATEGORIES    = ['all', 'functions', 'arrays', 'async', 'react', 'basics', 'strings']
