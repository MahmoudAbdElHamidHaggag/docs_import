qobjects = [
  {
    draganddroptext: "<code class='notranslate'>int scores[] = {25, 50, 75, 100};<br>for (i = 0; i ___ 4; i++) {<br>&nbsp;&nbsp;printf(\"%d\\n\", scores[i]);<br>}</code>",
    draganddropquestion: "The array has 4 high scores. Drag and drop the operator, so the loop prints all 4 scores.",
    options: ["&lt;", "&lt;=", "&gt;"],
    correct: [0]
  },
  {
    question: "This loop should print all 4 high scores, but it only prints 3. What is wrong?<br><code class='codeblock notranslate'>int scores[] = {25, 50, 75, 100};<br>for (i = 0; i &lt; 3; i++) {<br>&nbsp;&nbsp;printf(\"%d\\n\", scores[i]);<br>}</code>",
    options: [
      "<code class='w3-codespan notranslate'>i &lt; 3</code> should be <code class='w3-codespan notranslate'>i &lt; 4</code>",
      "<code class='w3-codespan notranslate'>i = 0</code> should be <code class='w3-codespan notranslate'>i = 1</code>",
      "Nothing is wrong"
    ],
    correct: 0
  },
  {
    draganddroptext: "<code class='notranslate'>int length = sizeof(scores) / ___(scores[0]);</code>",
    draganddropquestion: "Drag and drop the missing part to get the number of elements in the array.",
    options: ["strlen", "sizeof", "length"],
    correct: [1]
  },
  {
    question: "What is the value of <code class='w3-codespan notranslate'>length</code>?<br><code class='codeblock notranslate'>int scores[] = {25, 50, 75, 100, 125};<br>int length = sizeof(scores) / sizeof(scores[0]);</code>",
    options: [
      "4",
      "5",
      "20"
    ],
    correct: 1
  },
  {
    question: "Why is <code class='w3-codespan notranslate'>i &lt; length</code> better than <code class='w3-codespan notranslate'>i &lt; 4</code> in the loop?",
    options: [
      "It works for arrays of any size",
      "It makes the loop print the values backwards",
      "It makes the array bigger"
    ],
    correct: 0
  }
]
