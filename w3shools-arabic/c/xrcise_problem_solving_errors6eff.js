qobjects = [
  {
    question: "In a game, you pick a number from 1 to 10. Which numbers are the edge cases?",
    options: [
      "4 and 7",
      "1 and 10",
      "5 and 6"
    ],
    correct: 1
  },
  {
    question: "The player picks 10, but the game says \"Not allowed\". What is wrong?<br><code class='codeblock notranslate'>if (guess &gt;= 1 &amp;&amp; guess &lt; 10) {<br>&nbsp;&nbsp;printf(\"OK\");<br>} else {<br>&nbsp;&nbsp;printf(\"Not allowed\");<br>}</code>",
    options: [
      "<code class='w3-codespan notranslate'>guess &lt; 10</code> should be <code class='w3-codespan notranslate'>guess &lt;= 10</code>",
      "<code class='w3-codespan notranslate'>guess &gt;= 1</code> should be <code class='w3-codespan notranslate'>guess &gt; 1</code>",
      "Nothing is wrong"
    ],
    correct: 0
  },
  {
    question: "The game asks how many players there are. Which of these is an edge case?",
    options: [
      "2",
      "0",
      "3"
    ],
    correct: 1
  },
  {
    draganddroptext: "<code class='notranslate'>if (guess ___ secret) {<br>&nbsp;&nbsp;printf(\"You win!\");<br>}</code>",
    draganddropquestion: "Drag and drop the operator that checks if the guess is the same as the secret number.",
    options: ["=", "==", "!="],
    correct: [1]
  },
  {
    question: "The game should have 3 rounds. How many rounds does this loop print?<br><code class='codeblock notranslate'>for (int round = 0; round &lt;= 3; round++) {<br>&nbsp;&nbsp;printf(\"Round %d\\n\", round);<br>}</code>",
    options: [
      "3",
      "4",
      "2"
    ],
    correct: 1
  }
]
