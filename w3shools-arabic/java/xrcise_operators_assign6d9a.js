qobjects = [
  {
    draganddroptext: "<code class='notranslate'>int score = 10;<br>score ___ 5;</code>",
    draganddropquestion: "A player scores 5 more points. Drag and drop the operator that adds 5 to <code class='w3-codespan notranslate'>score</code>.",
    options: ["=", "+=", "=="],
    correct: [1]
  },
  {
    question: "What does this code print?<br><code class='codeblock notranslate'>int coins = 100;<br>coins += 50;<br>System.out.println(coins);</code>",
    options: [
      "50",
      "100",
      "150"
    ],
    correct: 2
  },
  {
    question: "You have 20 coins, and this code should add 5 more. But after it runs, <code class='w3-codespan notranslate'>coins</code> is 5. What is wrong?<br><code class='codeblock notranslate'>int coins = 20;<br>coins = 5;</code>",
    options: [
      "<code class='w3-codespan notranslate'>=</code> should be <code class='w3-codespan notranslate'>+=</code>",
      "<code class='w3-codespan notranslate'>coins</code> should start at 5",
      "Nothing is wrong"
    ],
    correct: 0
  },
  {
    question: "Which line does the same as <code class='w3-codespan notranslate'>x -= 3;</code>?",
    options: [
      "<code class='w3-codespan notranslate'>x = x - 3;</code>",
      "<code class='w3-codespan notranslate'>x = 3 - x;</code>",
      "<code class='w3-codespan notranslate'>x = -3;</code>"
    ],
    correct: 0
  },
  {
    draganddroptext: "<code class='notranslate'>coins ___ 2;</code>",
    draganddropquestion: "You give away half of your coins. Drag and drop the operator that divides <code class='w3-codespan notranslate'>coins</code> by 2.",
    options: ["*=", "/=", "-="],
    correct: [1]
  }
]
