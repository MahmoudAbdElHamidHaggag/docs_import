qobjects = [
  {
    question: "What does <code class='w3-codespan'>strlen(carName)</code> return?<br><code class='codeblock'>char carName[] = \"Volvo\";</code>",
    options: [
      "4",
      "5",
      "6",
      "Volvo"
    ],
    correct: 1
  },
  {
    fillintheblanks: "exercise_strings6.htm"
  },
  {
    question: "Why does <code class='w3-codespan'>sizeof</code> give <code class='w3-codespan'>6</code> for the string <code class='w3-codespan'>\"Volvo\"</code>, and not <code class='w3-codespan'>5</code>?",
    options: [
      "Because the first index is 1",
      "Because sizeof also counts the double quotes",
      "Because sizeof also counts the \\0 character at the end",
      "Because sizeof adds one extra for the loop"
    ],
    correct: 2
  },
  {
    question: "What will this code output?<br><code class='codeblock'>char word[] = \"Hi!\";<br>int i;<br><br>for (i = 0; i &lt; 3; ++i) {<br>&nbsp;&nbsp;printf(\"%c-\", word[i]);<br>}</code>",
    options: [
      "Hi!",
      "Hi!-",
      "H-i-!",
      "H-i-!-"
    ],
    correct: 3
  }
]
