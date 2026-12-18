qobjects = [
  {
    draganddroptext: "<code class='notranslate'>System.out.println(isLoggedIn ___ hasTicket);</code>",
    draganddropquestion: "You can play the game if you are logged in and have a ticket. Drag and drop the operator.",
    options: ["&amp;&amp;", "||", "!"],
    correct: [0]
  },
  {
    question: "What does this code print?<br><code class='codeblock notranslate'>boolean a = true;<br>boolean b = false;<br>System.out.println(a || b);</code>",
    options: [
      "true",
      "false",
      "An error"
    ],
    correct: 0
  },
  {
    question: "What does this code print?<br><code class='codeblock notranslate'>boolean isRaining = true;<br>System.out.println(!isRaining);</code>",
    options: [
      "true",
      "false",
      "An error"
    ],
    correct: 1
  },
  {
    question: "A player should get a bonus if they have more than 100 points or found the gold key. But a player with the key and 50 points gets no bonus. What is wrong?<br><code class='codeblock notranslate'>boolean bonus = points &gt; 100 &amp;&amp; hasKey;</code>",
    options: [
      "<code class='w3-codespan notranslate'>&amp;&amp;</code> should be <code class='w3-codespan notranslate'>||</code>",
      "<code class='w3-codespan notranslate'>&gt;</code> should be <code class='w3-codespan notranslate'>&lt;</code>",
      "Nothing is wrong"
    ],
    correct: 0
  },
  {
    question: "What does this code print?<br><code class='codeblock notranslate'>int x = 5;<br>System.out.println(x &gt; 3 &amp;&amp; x &lt; 10);</code>",
    options: [
      "true",
      "false",
      "5"
    ],
    correct: 0
  }
]
