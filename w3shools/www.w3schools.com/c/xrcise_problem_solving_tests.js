qobjects = [
  {
    draganddroptext: "<code class='notranslate'>if (result ___ expected) {<br>&nbsp;&nbsp;printf(\"PASS\");<br>} else {<br>&nbsp;&nbsp;printf(\"FAIL\");<br>}</code>",
    draganddropquestion: "You are the judge! Drag and drop the operator that checks if the result is the same as the expected answer.",
    options: ["!=", "==", "="],
    correct: [1]
  },
  {
    question: "Bug hunt! Your tests print this. Which test case found a bug?<br><code class='codeblock notranslate'>PASS: 7<br>PASS: 4<br>FAIL: 0</code>",
    options: [
      "7",
      "4",
      "0"
    ],
    correct: 2
  },
  {
    question: "<code class='w3-codespan notranslate'>isEven()</code> returns 1 if a number is even, and 0 if not. What is the expected answer for <code class='w3-codespan notranslate'>isEven(4)</code>?",
    options: [
      "1",
      "0",
      "4"
    ],
    correct: 0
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
