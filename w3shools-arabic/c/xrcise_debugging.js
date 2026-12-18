qobjects = [
  {
    question: "This code should print 15, but it prints 5. What is wrong?<br><code class='codeblock notranslate'>int x = 10;<br>int y = 5;<br>int result = x - y;<br>printf(\"%d\", result);</code>",
    options: [
      "It should be <code class='w3-codespan notranslate'>x + y</code>, not <code class='w3-codespan notranslate'>x - y</code>",
      "<code class='w3-codespan notranslate'>printf()</code> should be called two times",
      "Nothing is wrong"
    ],
    correct: 0
  },
  {
    question: "The program prints \"Before division\", but never \"After division\". What happened?<br><code class='codeblock notranslate'>int x = 10;<br>int y = 0;<br>printf(\"Before division\\n\");<br>int z = x / y;<br>printf(\"After division\\n\");</code>",
    options: [
      "The program crashed at <code class='w3-codespan notranslate'>x / y</code>",
      "<code class='w3-codespan notranslate'>printf()</code> is broken",
      "The program finished normally"
    ],
    correct: 0
  },
  {
    draganddroptext: "<code class='notranslate'>if (y ___ 0) {<br>&nbsp;&nbsp;int z = x / y;<br>&nbsp;&nbsp;printf(\"Result: %d\\n\", z);<br>}</code>",
    draganddropquestion: "Drag and drop the operator that checks that <code class='w3-codespan notranslate'>y</code> is not zero before you divide.",
    options: ["==", "!=", "="],
    correct: [1]
  },
  {
    question: "The compiler says:<br><code class='codeblock notranslate'>error: expected ';' before 'printf'</code><br>What should you fix?",
    options: [
      "Add the missing semicolon",
      "Remove all the <code class='w3-codespan notranslate'>printf()</code> lines",
      "Restart the computer"
    ],
    correct: 0
  },
  {
    question: "The array has 3 values. Which index is out of bounds?<br><code class='codeblock notranslate'>int numbers[3] = {10, 20, 30};</code>",
    options: [
      "0",
      "2",
      "5"
    ],
    correct: 2
  }
]
