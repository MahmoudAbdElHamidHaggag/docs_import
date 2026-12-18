qobjects = [
  {
    question: "What does this code print?<br><code class='codeblock notranslate'>char fruits[3][10] = {\"Apple\", \"Banana\", \"Cherry\"};<br>printf(\"%s\", fruits[1]);</code>",
    options: [
      "Apple",
      "Banana",
      "Cherry"
    ],
    correct: 1
  },
  {
    question: "What does this code print?<br><code class='codeblock notranslate'>char fruits[3][10] = {\"Apple\", \"Banana\", \"Cherry\"};<br>printf(\"%c\", fruits[2][0]);</code>",
    options: [
      "C",
      "Cherry",
      "h"
    ],
    correct: 0
  },
  {
    question: "This code should change the first fruit to \"Mango\", but it gives an error. What is wrong?<br><code class='codeblock notranslate'>fruits[0] = \"Mango\";</code>",
    options: [
      "You cannot use <code class='w3-codespan notranslate'>=</code> for strings. Use <code class='w3-codespan notranslate'>strcpy(fruits[0], \"Mango\");</code>",
      "It should be <code class='w3-codespan notranslate'>fruits[1]</code>",
      "\"Mango\" is too long"
    ],
    correct: 0
  },
  {
    draganddroptext: "<code class='notranslate'>if (___(guests[i], name) == 0) {<br>&nbsp;&nbsp;found = 1;<br>}</code>",
    draganddropquestion: "Is Jenny on the guest list? Drag and drop the function that compares two strings.",
    options: ["strcpy", "strcmp", "strlen"],
    correct: [1]
  },
  {
    question: "How many names can this array hold?<br><code class='codeblock notranslate'>char names[5][20];</code>",
    options: [
      "5",
      "20",
      "100"
    ],
    correct: 0
  }
]
