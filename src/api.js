// Simulated backend. Do not "fix" the delay logic — it's intentional,
// it exists to mimic real-world network variability.

const ALL_TASKS = [
  { id: 1, title: 'Write project proposal', completed: true, tag: 'work' },
  { id: 2, title: 'Review pull request #482', completed: false, tag: 'work' },
  { id: 3, title: 'Buy groceries', completed: false, tag: 'home' },
  { id: 4, title: 'Book dentist appointment', completed: false, tag: 'home' },
  { id: 5, title: 'Refactor auth module', completed: true, tag: 'work' },
  { id: 6, title: 'Plan weekend trip', completed: false, tag: 'personal' },
  { id: 7, title: 'Update resume', completed: false, tag: 'personal' },
  { id: 8, title: 'Fix flaky CI test', completed: false, tag: 'work' },
  { id: 9, title: 'Read design doc', completed: true, tag: 'work' },
  { id: 10, title: 'Water the plants', completed: false, tag: 'home' },
]

let nextId = 11

// Randomized latency (150ms - 900ms) on purpose: short queries can resolve
// AFTER longer ones that were fired earlier. This mirrors real network
// behavior and is the intended way to exercise request-ordering handling.
function randomDelay() {
  return 150 + Math.random() * 750
}

export function fetchTasks(query = '') {
  const delay = randomDelay()
  return new Promise((resolve) => {
    setTimeout(() => {
      const q = query.trim().toLowerCase()
      const results = q
        ? ALL_TASKS.filter((t) => t.title.toLowerCase().includes(q))
        : [...ALL_TASKS]
      resolve(results)
    }, delay)
  })
}

export function createTask(title, tag = 'personal') {
  const task = { id: nextId++, title, completed: false, tag }
  ALL_TASKS.push(task)
  return new Promise((resolve) => setTimeout(() => resolve(task), 200))
}
