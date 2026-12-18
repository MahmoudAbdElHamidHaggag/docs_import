qobjects = [
  {
    question: "This code gives an error. What is wrong?<br><code class='codeblock notranslate'>int score = \"100\";</code>",
    options: [
      "<code class='w3-codespan notranslate'>score</code> is an <code class='w3-codespan notranslate'>int</code>, but the value is text. Remove the quotes: <code class='w3-codespan notranslate'>int score = 100;</code>",
      "A semicolon is missing",
      "The name <code class='w3-codespan notranslate'>score</code> is not allowed"
    ],
    correct: 0
  },
  {
    question: "The coins should be shared between the players. What happens when this code runs?<br><code class='codeblock notranslate'>int coins = 10;<br>int players = 0;<br>System.out.println(coins / players);</code>",
    options: [
      "It prints 0",
      "It prints 10",
      "The program stops with an <code class='w3-codespan notranslate'>ArithmeticException</code>"
    ],
    correct: 2
  },
  {
    question: "What kind of error is this?<br><code class='codeblock notranslate'>int[] scores = {10, 20, 30};<br>System.out.println(scores[5]);</code>",
    options: [
      "Compile-time error",
      "Runtime error",
      "Logical error"
    ],
    correct: 1
  },
  {
    question: "This code gives the error <code class='w3-codespan notranslate'>cannot find symbol</code>. What is wrong?<br><code class='codeblock notranslate'>int points = 50;<br>System.out.println(score);</code>",
    options: [
      "The variable <code class='w3-codespan notranslate'>score</code> was never declared",
      "<code class='w3-codespan notranslate'>println()</code> cannot print numbers",
      "A semicolon is missing"
    ],
    correct: 0
  },
  {
    draganddroptext: "<code class='notranslate'>int score1 = 50;<br>int score2 = 20;<br>int total = score1 ___ score2;<br>System.out.println(\"Total: \" + total);</code>",
    draganddropquestion: "The program prints \"Total: 30\", but it should add the scores of both players. Drag and drop the operator that fixes the logical error.",
    options: ["-", "+", "/"],
    correct: [1]
  }
]
