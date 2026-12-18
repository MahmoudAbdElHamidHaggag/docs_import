qobjects = [
  {
    draganddroptext: "<code class='notranslate'>___ int MAX_LIVES = 3;</code>",
    draganddropquestion: "In this game, the number of lives should never change. Drag and drop the keyword that makes <code class='w3-codespan notranslate'>MAX_LIVES</code> a constant.",
    options: ["final", "var", "const"],
    correct: [0]
  },
  {
    question: "This code gives an error. What is wrong?<br><code class='codeblock notranslate'>final int MAX_LIVES = 3;<br>MAX_LIVES = 5;</code>",
    options: [
      "You cannot change the value of a <code class='w3-codespan notranslate'>final</code> variable",
      "The variable name must be written in lowercase",
      "Nothing is wrong"
    ],
    correct: 0
  },
  {
    question: "Which of these values should be stored in a <code class='w3-codespan notranslate'>final</code> variable?",
    options: [
      "The number of minutes in an hour",
      "The score of a player",
      "The number of players online"
    ],
    correct: 0
  },
  {
    question: "What does this code print?<br><code class='codeblock notranslate'>final int MAX_LIVES = 3;<br>System.out.println(\"You have \" + MAX_LIVES + \" lives\");</code>",
    options: [
      "You have 3 lives",
      "You have MAX_LIVES lives",
      "An error, because <code class='w3-codespan notranslate'>MAX_LIVES</code> is final"
    ],
    correct: 0
  }
]
