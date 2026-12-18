qobjects = [
  {
    question: "What does this code print?<br><code class='codeblock notranslate'>printf(\"%d\", 2 + 3 * 4);</code>",
    options: [
      "20",
      "14",
      "9"
    ],
    correct: 1
  },
  {
    question: "You buy 2 apples and 3 bananas, and each fruit costs 4. The total price should be 20, but this code prints 14. What is wrong?<br><code class='codeblock notranslate'>printf(\"%d\", 2 + 3 * 4);</code>",
    options: [
      "Add parentheses: <code class='w3-codespan notranslate'>(2 + 3) * 4</code>",
      "Use <code class='w3-codespan notranslate'>-</code> instead of <code class='w3-codespan notranslate'>+</code>",
      "Nothing is wrong"
    ],
    correct: 0
  },
  {
    draganddroptext: "<code class='notranslate'>int result = ___10 - 2___ * 3;&nbsp;&nbsp;// 24</code>",
    draganddropquestion: "Drag and drop the parentheses, so the subtraction happens first.",
    options: ["(", ")", "{"],
    correct: [0,1]
  },
  {
    question: "What does this code print?<br><code class='codeblock notranslate'>printf(\"%d\", 10 - 2 + 5);</code>",
    options: [
      "13",
      "3",
      "17"
    ],
    correct: 0
  },
  {
    question: "What does this code print?<br><code class='codeblock notranslate'>printf(\"%d\", 5 + 3 &gt; 7);</code>",
    options: [
      "1",
      "0",
      "8"
    ],
    correct: 0
  }
]
