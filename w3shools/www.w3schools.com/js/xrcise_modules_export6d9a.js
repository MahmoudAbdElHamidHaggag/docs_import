qobjects = [
  {
    question: "What happens when you import a named export with a misspelled name?<br><code class='codeblock'>import { calcluate } from './math.js';</code>",
    options: [
      "JavaScript corrects the name for you",
      "You get an error",
      "The default export is imported instead"
    ],
    correct: 1
  },
  {
    fillintheblanks: "exercise_js_modules_export1.htm"
  },
  {
    question: "Look at this module file. Which function is a <b>named</b> export?<br><code class='codeblock'>export default function parse() { ... }<br><br>export function validate() { ... }</code>",
    options: [
      "Only <code>parse</code>",
      "Both <code>parse</code> and <code>validate</code>",
      "Only <code>validate</code>",
      "Neither of them"
    ],
    correct: 2
  }
]
