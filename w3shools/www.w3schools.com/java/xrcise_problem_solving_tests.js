qobjects = [
  {
    draganddroptext: "A test case has an ___, and the ___ output.",
    draganddropquestion: "Drag and drop the two parts of a test case.",
    options: ["expected", "input", "random"],
    correct: [1,0]
  },
  {
    question: "The expected output is <code class='w3-codespan notranslate'>Even</code>. Your program prints <code class='w3-codespan notranslate'>even</code>. Does the test case pass?",
    options: [
      "No, the output must be exactly the same",
      "Yes, because the logic is right",
      "Yes, but only for even numbers"
    ],
    correct: 0
  },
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
    question: "Bug hunt! Your tests print this. Which test case found a bug?<br><code class='codeblock notranslate'>PASS: 7<br>PASS: 4<br>FAIL: -7</code>",
    options: [
      "7",
      "4",
      "-7"
    ],
    correct: 2
  },
  {
    question: "Your program passes the tests 7, 4 and 0. Which test case should you add to find more bugs?",
    options: [
      "6",
      "-7",
      "8"
    ],
    correct: 1
  }
]
