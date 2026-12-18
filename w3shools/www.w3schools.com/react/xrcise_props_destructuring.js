const qobjects = [
  {
    draganddroptext: "<code>function User(___ name ___) {<br>&nbsp;&nbsp;return &lt;h1&gt;{name}&lt;/h1&gt;;<br>}</code>",
    draganddropquestion: "Complete the code to destructure props in the function parameter:",
    options: [
      "<code>{</code>",
      "<code>}</code>",
      "<code>(</code>",
      "<code>)</code>",
      "<code>props</code>",
      "<code>=</code>"
    ],
    correct: [0, 1]
  },
  {
    question: "How do you set a default value when destructuring props?",
    options: [
      "<code>function User({name || 'Anon'})</code>",
      "<code>function User({name: 'Anon'})</code>",
      "<code>function User({name = 'Anon'})</code>",
      "<code>function User({name ?? 'Anon'})</code>"
    ],
    correct: 2
  },
  {
    draganddroptext: "<code>function User(props) {<br>&nbsp;&nbsp;const {name, ___ rest} = props;<br>&nbsp;&nbsp;return &lt;h1&gt;{rest.age}&lt;/h1&gt;;<br>}</code>",
    draganddropquestion: "Complete the code to collect remaining props using the rest operator:",
    options: [
      "<code>...</code>",
      "<code>*</code>",
      "<code>&</code>",
      "<code>+</code>"
    ],
    correct: [0]
  }
];
