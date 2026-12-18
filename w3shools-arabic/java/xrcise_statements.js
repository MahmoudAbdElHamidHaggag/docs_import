qobjects = [
  {
    question: "What does this code print?<br><code class='codeblock notranslate'>System.out.println(\"Level 1\");<br>System.out.println(\"Level 2\");<br>System.out.println(\"Game over\");</code>",
    options: [
      "Level 1<br>Level 2<br>Game over",
      "Game over<br>Level 2<br>Level 1",
      "Game over"
    ],
    correct: 0
  },
  {
    question: "This code should print a welcome message, but it gives an error. What is wrong?<br><code class='codeblock notranslate'>System.out.println(\"Welcome to the game!\")</code>",
    options: [
      "The semicolon <code class='w3-codespan notranslate'>;</code> is missing at the end",
      "The text should be inside single quotes",
      "Nothing is wrong"
    ],
    correct: 0
  },
  {
    question: "This code should print \"Ready\" and then \"Go!\". But it prints \"Go!\" first. What is wrong?<br><code class='codeblock notranslate'>System.out.println(\"Go!\");<br>System.out.println(\"Ready\");</code>",
    options: [
      "The two statements are in the wrong order",
      "A semicolon is missing",
      "Nothing is wrong"
    ],
    correct: 0
  },
  {
    draganddroptext: "<code class='notranslate'>System.out.println(\"You win!\")___</code>",
    draganddropquestion: "Drag and drop the missing symbol, so the program can run.",
    options: [";", ".", ","],
    correct: [0]
  }
]
