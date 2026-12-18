qobjects = [
  {
    draganddroptext: "<code class='notranslate'>printf(\"%d\", isLoggedIn ___ hasTicket);</code>",
    draganddropquestion: "You can play the game if you are logged in AND have a ticket. Drag and drop the operator.",
    options: ["&amp;&amp;", "||", "!"],
    correct: [0]
  },
  {
    question: "What does this code print?<br><code class='codeblock notranslate'>int a = 1;<br>int b = 0;<br>printf(\"%d\", a || b);</code>",
    options: [
      "1",
      "0",
      "2"
    ],
    correct: 0
  },
  {
    question: "What does this code print?<br><code class='codeblock notranslate'>int isRaining = 1;<br>printf(\"%d\", !isRaining);</code>",
    options: [
      "1",
      "0",
      "-1"
    ],
    correct: 1
  },
  {
    question: "A player should get a bonus if they have more than 100 points OR found the gold key. What is wrong?<br><code class='codeblock notranslate'>int bonus = points &gt; 100 &amp;&amp; hasKey;</code>",
    options: [
      "<code class='w3-codespan notranslate'>&amp;&amp;</code> should be <code class='w3-codespan notranslate'>||</code>",
      "<code class='w3-codespan notranslate'>&gt;</code> should be <code class='w3-codespan notranslate'>&lt;</code>",
      "Nothing is wrong"
    ],
    correct: 0
  },
  {
    question: "What does this code print?<br><code class='codeblock notranslate'>int x = 5;<br>printf(\"%d\", x &gt; 3 &amp;&amp; x &lt; 10);</code>",
    options: [
      "1",
      "0",
      "5"
    ],
    correct: 0
  }
]
