qobjects = [
  {
    question: "The file <code class='w3-codespan'>message.js</code> has a default export. Which line imports it with the name <code class='w3-codespan'>text</code>?",
    options: [
      "<code>import { text } from \"./message.js\";</code>",
      "<code>import * text from \"./message.js\";</code>",
      "<code>import default text from \"./message.js\";</code>",
      "<code>import text from \"./message.js\";</code>"
    ],
    correct: 3
  },
  {
    fillintheblanks: "exercise_js_modules_import1.htm"
  },
  {
    question: "The file <code class='w3-codespan'>parser.js</code> has the default export <code class='w3-codespan'>parse</code> and the named exports <code class='w3-codespan'>validate</code> and <code class='w3-codespan'>format</code>. Which line imports all three?",
    options: [
      "<code>import parse, { validate, format } from './parser.js';</code>",
      "<code>import { parse, validate, format } from './parser.js';</code>",
      "<code>import { validate, format }, parse from './parser.js';</code>"
    ],
    correct: 0
  }
]
