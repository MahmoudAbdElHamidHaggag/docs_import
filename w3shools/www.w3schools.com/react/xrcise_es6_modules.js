const qobjects = [
  {
    draganddroptext: "<code class='codeblock'>const name = 'John';<br>const age = 30;<br><br>___ { ___, ___ };</code>",
    draganddropquestion: "Complete the code to export both variables as named exports:",
    options: [
      "<code>function</code>",
      "<code>name</code>",
      "<code>const</code>",
      "<code>export</code>",
      "<code>age</code>",
      "<code>default</code>"
    ],
    correct: [3, 1, 4]
  },
  {
    question: "How do you import a default export?",
    options: [
      "<code>import { message } from './message';</code>",
      "<code>import message from './message';</code>",
      "<code>import * as message from './message';</code>"
    ],
    correct: 1
  },
  {
    question: "Which statement about default exports is true?",
    options: [
      "You can have multiple default exports in a file",
      "You can have only one default export per file",
      "Default exports must use curly braces when importing"
    ],
    correct: 1
  }
];

