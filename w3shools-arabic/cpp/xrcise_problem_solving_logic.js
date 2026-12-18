qobjects = [
  {
    draganddroptext: "How many players have more than 50 points? ___<br>What is the total of all the points? ___<br>What is the highest score? ___",
    draganddropquestion: "Drag and drop the building block that each question needs.",
    options: ["Sum", "Max or Min", "Count"],
    correct: [2,0,1]
  },
  {
    question: "Solve it by hand first: the players have 4, 9, 2 and 7 points. How many players have more than 5 points?",
    options: [
      "2",
      "3",
      "1"
    ],
    correct: 0
  },
  {
    question: "Which building block do you need to find out if any player got exactly 100 points?",
    options: [
      "Search",
      "Count",
      "Sum"
    ],
    correct: 0
  },
  {
    draganddroptext: "<code class='notranslate'>int total = 0;<br>for (int coin : coins) {<br>&nbsp;&nbsp;total ___ coin;<br>}</code>",
    draganddropquestion: "Collect all the coins! Drag and drop the operator that adds each coin to <code class='w3-codespan notranslate'>total</code>.",
    options: ["+=", "=", "=="],
    correct: [0]
  },
  {
    question: "You want the average of the scores 4, 6 and 8. What do you need to do?",
    options: [
      "Find the sum, then divide it by the number of scores",
      "Count the scores, and nothing more",
      "Find the highest score"
    ],
    correct: 0
  }
]
