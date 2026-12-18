qobjects = [
  {
    question: "What is the purpose of the <code class='w3-codespan'>\\0</code> character in C strings?",
    options: [
      "To mark the beginning of the string",
      "To separate each character in a string",
      "To indicate the end of the string",
      "To increase the length of the string by one"
    ],
    correct: 2
  },
  {
    question: "What will this code output?<br><code class='codeblock'>char greetings[] = \"Hello\";<br>printf(\"%zu\", sizeof(greetings));</code>",
    options: [
      "4",
      "5",
      "6",
      "7"
    ],
    correct: 2
  },
  {
    question: "True or False:<br>When you create a string with double quotes, like <code class='w3-codespan'>\"Hello\"</code>, you must add the <code class='w3-codespan'>\\0</code> character yourself.",
    options: [
      "True",
      "False"
    ],
    correct: 1
  },
  {
    question: "Which of these is a string literal?",
    options: [
      "<code class='w3-codespan'>'H'</code>",
      "<code class='w3-codespan'>\"Hello\"</code>",
      "<code class='w3-codespan'>greetings</code>",
      "<code class='w3-codespan'>{'H', 'i', '\\0'}</code>"
    ],
    correct: 1
  },
  {
    fillintheblanks: "exercise_strings2.htm"
  },
  {
    question: "What will this code output?<br><code class='codeblock'>char greetings[] = {'H', 'e', 'l', 'l', 'o', '\\0'};<br>printf(\"%s\", greetings);</code>",
    options: [
      "H",
      "Hello",
      "Hello World",
      "H e l l o"
    ],
    correct: 1
  }
]
