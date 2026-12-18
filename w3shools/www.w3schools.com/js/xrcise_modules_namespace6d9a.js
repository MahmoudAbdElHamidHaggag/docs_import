qobjects = [
  {
    question: "Which line calls the exported function <code class='w3-codespan'>add</code> after this import?<br><code class='codeblock'>import * as math from \"./math_module.js\";</code>",
    options: [
      "<code>add(2, 3);</code>",
      "<code>math[add](2, 3);</code>",
      "<code>math.add(2, 3);</code>"
    ],
    correct: 2
  },
  {
    fillintheblanks: "exercise_js_modules_namespace1.htm"
  },
  {
    question: "Which line re-exports all named exports of <code class='w3-codespan'>math_module.js</code> from another module?",
    options: [
      "<code>import * from \"./math_module.js\";</code>",
      "<code>export * from \"./math_module.js\";</code>",
      "<code>export default * from \"./math_module.js\";</code>",
      "<code>export all from \"./math_module.js\";</code>"
    ],
    correct: 1
  }
]
