/*
  Learn The Code - Teaching App
  =============================

  This file is intentionally packed with learning notes so the codebase itself
  can act as a study guide. Read from top to bottom as you progress.

  -----------------------------------------------------------------------------
  HOW TO LEARN CODING EFFECTIVELY
  -----------------------------------------------------------------------------
  1) Understand tiny pieces first.
     - Variables, values, and basic output are the real beginning.
     - Do not skip fundamentals. Advanced code is built from simple blocks.

  2) Write code every lesson.
     - Reading alone is not enough. Typing and fixing mistakes builds memory.

  3) Learn the loop:
     - Read problem
     - Predict output
     - Write code
     - Run code
     - Compare expected vs actual
     - Debug and repeat

  4) Focus on core programming ideas that transfer to every language:
     - Variables and data types
     - Conditions
     - Functions
     - Loops
     - Arrays and objects
     - Decomposition (break big tasks into small ones)
     - Debugging

  5) Then add real-world workflow:
     - Asynchronous behavior
     - Immutability and predictable state updates
     - Version control with Git
     - Reading docs and testing assumptions

  -----------------------------------------------------------------------------
  LEARNING ROADMAP AFTER THIS APP
  -----------------------------------------------------------------------------
  - Build 3 small projects:
    1. Calculator
    2. Habit tracker
    3. Notes app with search

  - Learn browser/web essentials:
    - HTML structure and semantics
    - CSS layout (Flexbox, Grid, responsive design)
    - DOM APIs and events

  - Learn tooling:
    - Terminal basics
    - npm scripts
    - Git commits + branching
    - Debugger in browser DevTools

  - Learn code quality practices:
    - Naming that explains intent
    - Small functions with one responsibility
    - Guard clauses and explicit error handling
    - Basic unit tests

  -----------------------------------------------------------------------------
  IMPORTANT NOTE
  -----------------------------------------------------------------------------
  No single file can contain every programming concept in full depth. This app
  gives a practical first path and the necessary fundamentals in order.
*/

const STORAGE_KEY = 'learn-the-code-progress-v1';

/**
 * Each lesson includes:
 * - Concept explanations displayed in the UI
 * - Example code
 * - A challenge with starter code
 * - A validator function that checks your solution
 */
const LESSONS = [
  {
    id: 'hello-world',
    stage: 'Stage 1: Foundation',
    title: 'Hello, World',
    goal: 'Output your first message and learn that code runs line by line.',
    content: [
      'Programming begins with making the computer do one clear action.',
      'In JavaScript, console.log(...) prints a value. The console is your first debugging tool.',
    ],
    bullets: [
      'Every statement is an instruction.',
      'The computer does not guess your intent. It follows exact text.',
      'Small wins matter: first output, then logic.',
    ],
    example: `console.log('Hello, world!');`,
    challenge: {
      prompt: 'Print a message that includes both the words "hello" and "world" using console.log.',
      starter: `// Type your first line of code below\n\n`,
      hint: 'Use console.log("Hello, world!"); (your exact punctuation can differ).',
      solution: `console.log('Hello, world!');`,
      validate: async (code) => {
        const exec = executeUserCode(code);
        const hasOutput = exec.logs.length > 0;
        const mentionsHelloWorld = exec.logs.some((line) => {
          const normalized = line.toLowerCase();
          return normalized.includes('hello') && normalized.includes('world');
        });

        return combineChecks([
          makeCheck(hasOutput, 'Code produced console output.', 'No console output found.'),
          makeCheck(
            mentionsHelloWorld,
            'Output includes hello + world.',
            'Your output should include both "hello" and "world".'
          ),
        ]);
      },
    },
  },
  {
    id: 'variables',
    stage: 'Stage 1: Foundation',
    title: 'Variables and Values',
    goal: 'Store information with names so you can reuse it later.',
    content: [
      'Variables are labeled boxes in memory. You store values and read them later.',
      'Use const when value should not change. Use let when value may change.',
    ],
    bullets: [
      'Clear names beat short names.',
      'const is a safe default.',
      'You can combine variables inside template strings.',
    ],
    example: "const language = 'JavaScript';\nlet year = 2026;\nconsole.log(`${language} ${year}`);",
    challenge: {
      prompt: 'Create const language = "JavaScript" and let year = 2026, then log them together.',
      starter: `const language = 'JavaScript';\nlet year = 2026;\n\n// Log both values below\n`,
      hint: 'Template string example: console.log(`${language} ${year}`);',
      solution: "const language = 'JavaScript';\nlet year = 2026;\nconsole.log(`${language} ${year}`);",
      validate: async (code) => {
        const exec = executeUserCode(code, ['language', 'year']);
        const varsCorrect = exec.exports.language === 'JavaScript' && exec.exports.year === 2026;
        const logCorrect = exec.logs.some((line) => line.includes('JavaScript') && line.includes('2026'));

        return combineChecks([
          makeCheck(varsCorrect, 'Variables have expected values.', 'Check language and year values.'),
          makeCheck(logCorrect, 'Log shows both values.', 'Log should include JavaScript and 2026.'),
        ]);
      },
    },
  },
  {
    id: 'math-strings',
    stage: 'Stage 1: Foundation',
    title: 'Math and Strings',
    goal: 'Compute values and turn them into readable messages.',
    content: [
      'Programs transform input into output. Arithmetic is one common transformation.',
      'Strings let you present computed values in human-readable format.',
    ],
    bullets: [
      'Order of operations still applies in code.',
      'A number and a string are different data types.',
      'Use template strings to combine text and values.',
    ],
    example:
      `const subtotal = 24;\nconst taxRate = 0.1;\nconst total = subtotal + subtotal * taxRate;\nconst message = ` +
      '`Total: ${total}`;' +
      `\nconsole.log(message);`,
    challenge: {
      prompt: 'Create subtotal = 24, taxRate = 0.1, total = subtotal + subtotal * taxRate, then make message = `Total: ${total}`.',
      starter:
        `const subtotal = 24;\nconst taxRate = 0.1;\n\n// Create total and message below\n`,
      hint: 'You need both a computed number (`total`) and a text string (`message`).',
      solution:
        `const subtotal = 24;\nconst taxRate = 0.1;\nconst total = subtotal + subtotal * taxRate;\nconst message = ` +
        '`Total: ${total}`;' +
        `\nconsole.log(message);`,
      validate: async (code) => {
        const exec = executeUserCode(code, ['subtotal', 'taxRate', 'total', 'message']);
        const totalCorrect = nearlyEqual(exec.exports.total, 26.4);
        const messageCorrect = typeof exec.exports.message === 'string' && exec.exports.message.includes('26.4');

        return combineChecks([
          makeCheck(totalCorrect, 'total is computed correctly.', 'Expected total to be 26.4.'),
          makeCheck(messageCorrect, 'message includes computed total.', 'message should include 26.4.'),
        ]);
      },
    },
  },
  {
    id: 'conditionals',
    stage: 'Stage 1: Foundation',
    title: 'Conditionals (if / else)',
    goal: 'Make decisions so code can branch based on data.',
    content: [
      'Conditionals are the first step from static scripts to decision-making programs.',
      'You evaluate a boolean expression and then run one block or another.',
    ],
    bullets: [
      'Use === for strict equality.',
      'Keep branch logic simple and readable.',
      'Name result variables clearly.',
    ],
    example: `const age = 20;\nlet result;\n\nif (age >= 18) {\n  result = 'adult';\n} else {\n  result = 'minor';\n}\n\nconsole.log(result);`,
    challenge: {
      prompt: 'Set age = 17 and assign result to "adult" if age >= 18, otherwise "minor".',
      starter: `const age = 17;\nlet result;\n\n// Add your if/else logic below\n`,
      hint: 'If age >= 18, result should be "adult". Otherwise result should be "minor".',
      solution:
        `const age = 17;\nlet result;\n\nif (age >= 18) {\n  result = 'adult';\n} else {\n  result = 'minor';\n}\n`,
      validate: async (code) => {
        const exec = executeUserCode(code, ['age', 'result']);
        const ageCorrect = exec.exports.age === 17;
        const resultCorrect = exec.exports.result === 'minor';

        return combineChecks([
          makeCheck(ageCorrect, 'age variable is set to 17.', 'Keep age equal to 17 for this exercise.'),
          makeCheck(resultCorrect, 'Conditional branch result is correct.', 'Expected result to be "minor".'),
        ]);
      },
    },
  },
  {
    id: 'functions',
    stage: 'Stage 2: Core Logic',
    title: 'Functions',
    goal: 'Package repeatable logic into named reusable blocks.',
    content: [
      'Functions turn repeated logic into a single reusable definition.',
      'Good functions take input (parameters) and return output.',
    ],
    bullets: [
      'Function name should describe behavior.',
      'Parameters are placeholders for real values.',
      'Return values make functions testable.',
    ],
    example: `function greet(name) {\n  return ` +
      '`Hi, ${name}!`;' +
      `\n}\n\nconsole.log(greet('Ada'));`,
    challenge: {
      prompt: 'Create function greet(name) that returns exactly `Hi, <name>!`.',
      starter: `function greet(name) {\n  // Return your greeting here\n}\n`,
      hint: 'Use a template string: return `Hi, ${name}!`;',
      solution: `function greet(name) {\n  return ` +
        '`Hi, ${name}!`;' +
        `\n}\n`,
      validate: async (code) => {
        const exec = executeUserCode(code, ['greet']);
        const fn = exec.exports.greet;
        const isFunction = typeof fn === 'function';
        const outputCorrect = isFunction && fn('Ada') === 'Hi, Ada!';

        return combineChecks([
          makeCheck(isFunction, 'greet is defined as a function.', 'Define greet as a function.'),
          makeCheck(outputCorrect, 'greet("Ada") returns expected string.', 'Expected "Hi, Ada!" from greet("Ada").'),
        ]);
      },
    },
  },
  {
    id: 'loops',
    stage: 'Stage 2: Core Logic',
    title: 'Loops',
    goal: 'Repeat actions without copy/paste code.',
    content: [
      'Loops are for repeated work with changing values.',
      'A for loop tracks an index and updates each iteration.',
    ],
    bullets: [
      'Initialize -> condition -> increment.',
      'Accumulators store running totals.',
      'Off-by-one errors are common. Test boundary cases.',
    ],
    example: `function sumTo(n) {\n  let total = 0;\n  for (let i = 1; i <= n; i += 1) {\n    total += i;\n  }\n  return total;\n}`,
    challenge: {
      prompt: 'Write function sumTo(n) that returns 1 + 2 + ... + n.',
      starter: `function sumTo(n) {\n  let total = 0;\n\n  // Add a loop here\n\n  return total;\n}\n`,
      hint: 'Use: for (let i = 1; i <= n; i += 1) { total += i; }',
      solution:
        `function sumTo(n) {\n  let total = 0;\n  for (let i = 1; i <= n; i += 1) {\n    total += i;\n  }\n  return total;\n}\n`,
      validate: async (code) => {
        const exec = executeUserCode(code, ['sumTo']);
        const fn = exec.exports.sumTo;
        const isFunction = typeof fn === 'function';
        const testFive = isFunction && fn(5) === 15;
        const testTen = isFunction && fn(10) === 55;

        return combineChecks([
          makeCheck(isFunction, 'sumTo is defined as a function.', 'Define sumTo(n) as a function.'),
          makeCheck(testFive, 'sumTo(5) is correct.', 'sumTo(5) should return 15.'),
          makeCheck(testTen, 'sumTo(10) is correct.', 'sumTo(10) should return 55.'),
        ]);
      },
    },
  },
  {
    id: 'arrays',
    stage: 'Stage 3: Data Structures',
    title: 'Arrays',
    goal: 'Store ordered collections and transform them.',
    content: [
      'Arrays hold lists of values in order.',
      'Array methods like map, filter, and reduce are foundational in modern JavaScript.',
    ],
    bullets: [
      'map transforms each element into a new value.',
      'Arrays are zero-indexed.',
      'Prefer non-mutating methods when learning predictable state.',
    ],
    example: `const numbers = [2, 4, 6, 8];\nconst doubled = numbers.map((n) => n * 2);\nconsole.log(doubled);`,
    challenge: {
      prompt: 'Create numbers = [2, 4, 6, 8] and doubled = numbers.map((n) => n * 2).',
      starter: `const numbers = [2, 4, 6, 8];\n\n// Create doubled below\n`,
      hint: 'Use map: const doubled = numbers.map((n) => n * 2);',
      solution: `const numbers = [2, 4, 6, 8];\nconst doubled = numbers.map((n) => n * 2);`,
      validate: async (code) => {
        const exec = executeUserCode(code, ['numbers', 'doubled']);
        const numbersOk = Array.isArray(exec.exports.numbers) && sameArray(exec.exports.numbers, [2, 4, 6, 8]);
        const doubledOk = Array.isArray(exec.exports.doubled) && sameArray(exec.exports.doubled, [4, 8, 12, 16]);

        return combineChecks([
          makeCheck(numbersOk, 'numbers array is correct.', 'numbers should be [2, 4, 6, 8].'),
          makeCheck(doubledOk, 'doubled array is correct.', 'doubled should be [4, 8, 12, 16].'),
        ]);
      },
    },
  },
  {
    id: 'objects',
    stage: 'Stage 3: Data Structures',
    title: 'Objects',
    goal: 'Group related values and behavior in one structure.',
    content: [
      'Objects model real entities with named properties.',
      'Methods are functions attached to objects.',
    ],
    bullets: [
      'Use objects for keyed data (not index-based lists).',
      'Dot notation reads and writes properties.',
      'Methods can use this to access sibling properties.',
    ],
    example: `const student = {\n  name: 'Mia',\n  completedLessons: 3,\n  nextLesson() {\n    return this.completedLessons + 1;\n  },\n};`,
    challenge: {
      prompt: 'Create object student with name "Mia", completedLessons 3, and method nextLesson() that returns completedLessons + 1.',
      starter: `const student = {\n  name: 'Mia',\n  completedLessons: 3,\n\n  // Add nextLesson method\n};\n`,
      hint: 'Method syntax: nextLesson() { return this.completedLessons + 1; }',
      solution:
        `const student = {\n  name: 'Mia',\n  completedLessons: 3,\n  nextLesson() {\n    return this.completedLessons + 1;\n  },\n};\n`,
      validate: async (code) => {
        const exec = executeUserCode(code, ['student']);
        const obj = exec.exports.student;
        const hasObject = obj && typeof obj === 'object';
        const fieldsOk = hasObject && obj.name === 'Mia' && obj.completedLessons === 3;
        const methodOk = hasObject && typeof obj.nextLesson === 'function' && obj.nextLesson() === 4;

        return combineChecks([
          makeCheck(hasObject, 'student object exists.', 'Create a student object.'),
          makeCheck(fieldsOk, 'student fields are correct.', 'Check name and completedLessons values.'),
          makeCheck(methodOk, 'nextLesson method works.', 'nextLesson() should return 4.'),
        ]);
      },
    },
  },
  {
    id: 'array-methods',
    stage: 'Stage 3: Data Structures',
    title: 'Array Methods Practice',
    goal: 'Use join and filter to reshape data.',
    content: [
      'join turns an array into a string.',
      'filter returns a new array containing only elements that match a condition.',
    ],
    bullets: [
      'Prefer expressive method chains over manual loops when simple.',
      'filter callback returns true to keep an item.',
      'This is a stepping stone to real data processing.',
    ],
    example: `const words = ['code', 'is', 'power'];\nconst sentence = words.join(' ');\nconst longWords = words.filter((word) => word.length > 2);`,
    challenge: {
      prompt: 'Create sentence from words using join(" "), and longWords containing only words with length > 2.',
      starter: `const words = ['code', 'is', 'power'];\n\n// Create sentence and longWords below\n`,
      hint: 'sentence uses join. longWords uses filter with word.length > 2.',
      solution:
        `const words = ['code', 'is', 'power'];\nconst sentence = words.join(' ');\nconst longWords = words.filter((word) => word.length > 2);`,
      validate: async (code) => {
        const exec = executeUserCode(code, ['sentence', 'longWords']);
        const sentenceOk = exec.exports.sentence === 'code is power';
        const longWordsOk = Array.isArray(exec.exports.longWords) && sameArray(exec.exports.longWords, ['code', 'power']);

        return combineChecks([
          makeCheck(sentenceOk, 'sentence is correct.', 'Expected sentence to equal "code is power".'),
          makeCheck(longWordsOk, 'longWords is correct.', 'longWords should be ["code", "power"].'),
        ]);
      },
    },
  },
  {
    id: 'debugging',
    stage: 'Stage 4: Real Workflow',
    title: 'Debugging Basics',
    goal: 'Find and fix logic and syntax mistakes systematically.',
    content: [
      'Debugging is not guessing. It is testing assumptions one by one.',
      'Most bugs are small mismatches: wrong operator, wrong type, wrong condition, wrong return.',
    ],
    bullets: [
      'Read error messages literally first.',
      'Check types, especially boolean vs string.',
      'Write tiny tests to isolate behavior.',
    ],
    example: `function isEven(n) {\n  return n % 2 === 0;\n}`,
    challenge: {
      prompt: 'Fix the function so it returns true for even numbers and false for odd numbers as booleans.',
      starter:
        `function isEven(n) {\n  if (n % 2 = 0) {\n    return 'true';\n  }\n\n  return 'false';\n}\n`,
      hint: 'Use strict comparison (===) and return booleans true/false, not strings.',
      solution:
        `function isEven(n) {\n  if (n % 2 === 0) {\n    return true;\n  }\n\n  return false;\n}\n`,
      validate: async (code) => {
        const exec = executeUserCode(code, ['isEven']);
        const fn = exec.exports.isEven;
        const isFunction = typeof fn === 'function';
        const caseTwo = isFunction && fn(2) === true;
        const caseThree = isFunction && fn(3) === false;
        const returnsBoolean = isFunction && typeof fn(2) === 'boolean' && typeof fn(3) === 'boolean';

        return combineChecks([
          makeCheck(isFunction, 'isEven function exists.', 'Define isEven as a function.'),
          makeCheck(caseTwo, 'isEven(2) is true.', 'Expected isEven(2) to be true.'),
          makeCheck(caseThree, 'isEven(3) is false.', 'Expected isEven(3) to be false.'),
          makeCheck(returnsBoolean, 'Function returns booleans.', 'Return true/false booleans, not strings.'),
        ]);
      },
    },
  },
  {
    id: 'async-basics',
    stage: 'Stage 4: Real Workflow',
    title: 'Async and Promises',
    goal: 'Handle operations that complete later without blocking everything.',
    content: [
      'Some work is delayed: network calls, timers, file operations.',
      'Promise + async/await lets you write delayed logic clearly.',
    ],
    bullets: [
      'async functions always return a Promise.',
      'await pauses inside async function only.',
      'Use this model for API calls and data loading.',
    ],
    example:
      `async function delayDouble(n) {\n  return new Promise((resolve) => {\n    setTimeout(() => resolve(n * 2), 200);\n  });\n}`,
    challenge: {
      prompt: 'Create async function delayDouble(n) that returns n * 2 after around 200ms using Promise + setTimeout.',
      starter: `async function delayDouble(n) {\n  // Return a Promise here\n}\n`,
      hint: 'Wrap setTimeout inside new Promise((resolve) => { ... }).',
      solution:
        `async function delayDouble(n) {\n  return new Promise((resolve) => {\n    setTimeout(() => {\n      resolve(n * 2);\n    }, 200);\n  });\n}\n`,
      validate: async (code) => {
        const exec = executeUserCode(code, ['delayDouble']);
        const fn = exec.exports.delayDouble;
        const isFunction = typeof fn === 'function';

        if (!isFunction) {
          return combineChecks([makeCheck(false, '', 'Define delayDouble as an async function.')]);
        }

        const startedAt = Date.now();
        const value = await fn(4);
        const elapsedMs = Date.now() - startedAt;
        const valueOk = value === 8;
        const delayed = elapsedMs >= 170;

        return combineChecks([
          makeCheck(true, 'delayDouble function exists.', 'delayDouble function missing.'),
          makeCheck(valueOk, 'delayDouble(4) resolves to 8.', 'Expected delayDouble(4) to resolve to 8.'),
          makeCheck(delayed, `Delay behavior looks correct (~${elapsedMs}ms).`, 'Result came back too quickly. Use setTimeout around 200ms.'),
        ]);
      },
    },
  },
  {
    id: 'mini-project',
    stage: 'Stage 5: Build Mode',
    title: 'Mini Project: Todo Logic',
    goal: 'Combine arrays, objects, and functions into practical app logic.',
    content: [
      'Most apps are data transformations: input data -> updated data.',
      'In this challenge you will write logic like a real task app uses.',
    ],
    bullets: [
      'Return new arrays instead of mutating original arrays.',
      'Keep each function focused on one change.',
      'Test both happy paths and edge cases.',
    ],
    example:
      `function addTask(tasks, title) {\n  const newTask = { id: tasks.length + 1, title, done: false };\n  return [...tasks, newTask];\n}\n\nfunction completeTask(tasks, id) {\n  return tasks.map((task) =>\n    task.id === id ? { ...task, done: true } : task\n  );\n}`,
    challenge: {
      prompt: 'Implement addTask(tasks, title) and completeTask(tasks, id). Keep operations immutable (do not mutate original array).',
      starter:
        `function addTask(tasks, title) {\n  // Return a new array with a new task object\n}\n\nfunction completeTask(tasks, id) {\n  // Return a new array with matching task marked done: true\n}\n`,
      hint: 'Use spread syntax for immutability: [...tasks, newTask] and task.id === id ? {...task, done: true} : task',
      solution:
        `function addTask(tasks, title) {\n  const newTask = {\n    id: tasks.length + 1,\n    title,\n    done: false,\n  };\n\n  return [...tasks, newTask];\n}\n\nfunction completeTask(tasks, id) {\n  return tasks.map((task) =>\n    task.id === id ? { ...task, done: true } : task\n  );\n}\n`,
      validate: async (code) => {
        const exec = executeUserCode(code, ['addTask', 'completeTask']);
        const addTask = exec.exports.addTask;
        const completeTask = exec.exports.completeTask;
        const fnsExist = typeof addTask === 'function' && typeof completeTask === 'function';

        if (!fnsExist) {
          return combineChecks([
            makeCheck(false, '', 'Both addTask and completeTask functions are required.'),
          ]);
        }

        const original = [
          { id: 1, title: 'Read docs', done: false },
          { id: 2, title: 'Write code', done: false },
        ];

        const added = addTask(original, 'Ship feature');
        const completed = completeTask(original, 2);

        const addOk = Array.isArray(added) && added.length === 3 && added[2].title === 'Ship feature' && added[2].done === false;
        const completeOk = Array.isArray(completed) && completed[1].done === true && completed[0].done === false;
        const immutable = original.length === 2 && original[1].done === false;

        return combineChecks([
          makeCheck(addOk, 'addTask behavior is correct.', 'addTask should append a new task with done: false.'),
          makeCheck(completeOk, 'completeTask behavior is correct.', 'completeTask should mark only matching id as done.'),
          makeCheck(immutable, 'Original input array stays unchanged.', 'Do not mutate the original tasks array.'),
        ]);
      },
    },
  },
];

const state = {
  currentLessonIndex: 0,
  completedLessonIds: [],
  drafts: {},
};

const elements = {
  lessonList: document.querySelector('#lessonList'),
  progressText: document.querySelector('#progressText'),
  progressBar: document.querySelector('#progressBar'),
  lessonStage: document.querySelector('#lessonStage'),
  lessonTitle: document.querySelector('#lessonTitle'),
  lessonGoal: document.querySelector('#lessonGoal'),
  lessonContent: document.querySelector('#lessonContent'),
  lessonExample: document.querySelector('#lessonExample'),
  challengePrompt: document.querySelector('#challengePrompt'),
  codeEditor: document.querySelector('#codeEditor'),
  hintPanel: document.querySelector('#hintPanel'),
  solutionPanel: document.querySelector('#solutionPanel'),
  feedbackPanel: document.querySelector('#feedbackPanel'),
  runBtn: document.querySelector('#runBtn'),
  hintBtn: document.querySelector('#hintBtn'),
  solutionBtn: document.querySelector('#solutionBtn'),
  resetBtn: document.querySelector('#resetBtn'),
  prevBtn: document.querySelector('#prevBtn'),
  nextBtn: document.querySelector('#nextBtn'),
};

init();

function init() {
  loadState();
  attachEvents();
  renderAll();
}

function attachEvents() {
  elements.lessonList.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-index]');
    if (!button) {
      return;
    }

    const targetIndex = Number(button.dataset.index);
    if (targetIndex > getMaxUnlockedIndex()) {
      return;
    }

    switchLesson(targetIndex);
  });

  elements.runBtn.addEventListener('click', handleRunChecks);

  elements.hintBtn.addEventListener('click', () => {
    const isHidden = elements.hintPanel.classList.toggle('hidden');
    elements.hintBtn.textContent = isHidden ? 'Hint' : 'Hide Hint';
  });

  elements.solutionBtn.addEventListener('click', () => {
    const isHidden = elements.solutionPanel.classList.toggle('hidden');
    elements.solutionBtn.textContent = isHidden ? 'Show Solution' : 'Hide Solution';
  });

  elements.resetBtn.addEventListener('click', () => {
    const lesson = getCurrentLesson();
    state.drafts[lesson.id] = lesson.challenge.starter;
    elements.codeEditor.value = lesson.challenge.starter;
    clearFeedback();
    saveState();
  });

  elements.prevBtn.addEventListener('click', () => {
    if (state.currentLessonIndex > 0) {
      switchLesson(state.currentLessonIndex - 1);
    }
  });

  elements.nextBtn.addEventListener('click', () => {
    const target = state.currentLessonIndex + 1;
    if (target <= getMaxUnlockedIndex() && target < LESSONS.length) {
      switchLesson(target);
    }
  });

  elements.codeEditor.addEventListener('input', () => {
    const lesson = getCurrentLesson();
    state.drafts[lesson.id] = elements.codeEditor.value;
    saveState();
  });
}

async function handleRunChecks() {
  const lesson = getCurrentLesson();
  const code = elements.codeEditor.value;

  state.drafts[lesson.id] = code;
  saveState();

  elements.feedbackPanel.textContent = 'Running checks...';
  elements.feedbackPanel.classList.remove('pass', 'fail');

  try {
    const result = await lesson.challenge.validate(code);
    renderFeedback(result);

    if (result.passed) {
      markLessonCompleted(lesson.id);
      renderSidebar();
      renderProgress();
      renderNavButtons();
    }
  } catch (error) {
    renderFeedback({
      passed: false,
      feedback: [`FAIL Runtime or syntax error: ${error.message}`],
    });
  }
}

function markLessonCompleted(lessonId) {
  if (!state.completedLessonIds.includes(lessonId)) {
    state.completedLessonIds.push(lessonId);
    saveState();
  }
}

function switchLesson(nextIndex) {
  if (nextIndex < 0 || nextIndex >= LESSONS.length) {
    return;
  }

  const previousLesson = getCurrentLesson();
  state.drafts[previousLesson.id] = elements.codeEditor.value;
  state.currentLessonIndex = nextIndex;
  saveState();

  renderLesson();
  renderSidebar();
  renderProgress();
  renderNavButtons();
}

function renderAll() {
  renderLesson();
  renderSidebar();
  renderProgress();
  renderNavButtons();
}

function renderLesson() {
  const lesson = getCurrentLesson();

  elements.lessonStage.textContent = lesson.stage;
  elements.lessonTitle.textContent = lesson.title;
  elements.lessonGoal.textContent = lesson.goal;

  const contentHtml = [
    ...lesson.content.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`),
    `<ul>${lesson.bullets.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>`,
  ].join('');

  elements.lessonContent.innerHTML = contentHtml;
  elements.lessonExample.textContent = lesson.example;
  elements.challengePrompt.textContent = lesson.challenge.prompt;

  elements.hintPanel.textContent = lesson.challenge.hint;
  elements.hintPanel.classList.add('hidden');
  elements.hintBtn.textContent = 'Hint';

  elements.solutionPanel.textContent = lesson.challenge.solution;
  elements.solutionPanel.classList.add('hidden');
  elements.solutionBtn.textContent = 'Show Solution';

  elements.codeEditor.value = state.drafts[lesson.id] || lesson.challenge.starter;
  clearFeedback();
}

function renderSidebar() {
  const maxUnlockedIndex = getMaxUnlockedIndex();
  elements.lessonList.innerHTML = '';

  LESSONS.forEach((lesson, index) => {
    const li = document.createElement('li');
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.index = String(index);
    button.className = 'lesson-item';

    const isCurrent = index === state.currentLessonIndex;
    const isCompleted = state.completedLessonIds.includes(lesson.id);
    const isLocked = index > maxUnlockedIndex;

    if (isCurrent) {
      button.classList.add('is-current');
    }

    if (isCompleted) {
      button.classList.add('is-complete');
    }

    if (isLocked) {
      button.classList.add('is-locked');
      button.disabled = true;
    }

    const statusText = isCompleted ? 'Complete' : isLocked ? 'Locked' : 'Open';

    button.innerHTML = `
      <span class="lesson-index">Lesson ${index + 1} - ${statusText}</span>
      <span class="lesson-name">${escapeHtml(lesson.title)}</span>
    `;

    li.appendChild(button);
    elements.lessonList.appendChild(li);
  });
}

function renderProgress() {
  const total = LESSONS.length;
  const completed = state.completedLessonIds.length;
  const pct = total === 0 ? 0 : Math.round((completed / total) * 100);

  elements.progressText.textContent = `${completed} / ${total} complete`;
  elements.progressBar.style.width = `${pct}%`;
}

function renderNavButtons() {
  const atFirst = state.currentLessonIndex === 0;
  const atLast = state.currentLessonIndex === LESSONS.length - 1;
  const nextLocked = state.currentLessonIndex + 1 > getMaxUnlockedIndex();

  elements.prevBtn.disabled = atFirst;
  elements.nextBtn.disabled = atLast || nextLocked;
}

function renderFeedback(result) {
  const lines = [...result.feedback];

  if (result.passed) {
    lines.push('PASS Lesson complete. Next lesson unlocked.');
  }

  elements.feedbackPanel.textContent = lines.join('\n');
  elements.feedbackPanel.classList.remove('pass', 'fail');
  elements.feedbackPanel.classList.add(result.passed ? 'pass' : 'fail');
}

function clearFeedback() {
  elements.feedbackPanel.textContent = 'Run checks after coding to see feedback.';
  elements.feedbackPanel.classList.remove('pass', 'fail');
}

function getCurrentLesson() {
  return LESSONS[state.currentLessonIndex];
}

function getMaxUnlockedIndex() {
  let contiguousCompleteCount = 0;

  for (const lesson of LESSONS) {
    if (state.completedLessonIds.includes(lesson.id)) {
      contiguousCompleteCount += 1;
    } else {
      break;
    }
  }

  if (contiguousCompleteCount >= LESSONS.length) {
    return LESSONS.length - 1;
  }

  return contiguousCompleteCount;
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return;
    }

    const parsed = JSON.parse(raw);

    if (Array.isArray(parsed.completedLessonIds)) {
      state.completedLessonIds = parsed.completedLessonIds.filter((id) => LESSONS.some((lesson) => lesson.id === id));
    }

    if (parsed.drafts && typeof parsed.drafts === 'object') {
      state.drafts = parsed.drafts;
    }

    if (Number.isInteger(parsed.currentLessonIndex)) {
      const safeIndex = clamp(parsed.currentLessonIndex, 0, LESSONS.length - 1);
      state.currentLessonIndex = Math.min(safeIndex, getMaxUnlockedIndex());
    }
  } catch {
    localStorage.removeItem(STORAGE_KEY);
  }
}

function saveState() {
  const snapshot = {
    currentLessonIndex: state.currentLessonIndex,
    completedLessonIds: state.completedLessonIds,
    drafts: state.drafts,
  };

  localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
}

function executeUserCode(code, captures = []) {
  const logs = [];
  const sandboxConsole = {
    log: (...args) => {
      logs.push(args.map((arg) => formatValue(arg)).join(' '));
    },
  };

  const captureLines = captures
    .map((name) => `"${name}": (typeof ${name} !== 'undefined' ? ${name} : undefined)`)
    .join(', ');

  const wrappedCode = `"use strict";\n${code}\nreturn { ${captureLines} };`;
  const runner = new Function('console', wrappedCode);
  const exports = runner(sandboxConsole);

  return { logs, exports };
}

function makeCheck(ok, passMessage, failMessage) {
  return {
    ok,
    message: ok ? `PASS ${passMessage}` : `FAIL ${failMessage}`,
  };
}

function combineChecks(checks) {
  return {
    passed: checks.every((check) => check.ok),
    feedback: checks.map((check) => check.message),
  };
}

function sameArray(a, b) {
  if (!Array.isArray(a) || !Array.isArray(b) || a.length !== b.length) {
    return false;
  }

  return a.every((value, index) => value === b[index]);
}

function nearlyEqual(a, b, tolerance = 0.00001) {
  return typeof a === 'number' && Math.abs(a - b) <= tolerance;
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function formatValue(value) {
  if (typeof value === 'string') {
    return value;
  }

  try {
    return JSON.stringify(value);
  } catch {
    return String(value);
  }
}

function escapeHtml(text) {
  const map = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  };

  return String(text).replace(/[&<>"']/g, (char) => map[char]);
}
