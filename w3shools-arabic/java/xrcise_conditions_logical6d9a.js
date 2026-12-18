qobjects = [
  {
    question: "What does this code print?<br><code class='codeblock notranslate'>int age = 15;<br>boolean withParent = true;<br>if (age &gt;= 18 || withParent) {<br>&nbsp;&nbsp;System.out.println(\"Enjoy the movie!\");<br>} else {<br>&nbsp;&nbsp;System.out.println(\"Sorry, you are too young.\");<br>}</code>",
    options: [
      "Enjoy the movie!",
      "Sorry, you are too young.",
      "Nothing"
    ],
    correct: 0
  },
  {
    draganddroptext: "<code class='notranslate'>if (hasTicket ___ age &gt;= 12) {<br>&nbsp;&nbsp;System.out.println(\"Enjoy the movie!\");<br>}</code>",
    draganddropquestion: "To watch the movie, you need a ticket and must be 12 or older. Drag and drop the missing operator.",
    options: ["&amp;&amp;", "||", "!"],
    correct: [0]
  },
  {
    question: "What does this code print?<br><code class='codeblock notranslate'>boolean isSoldOut = false;<br>if (!isSoldOut) {<br>&nbsp;&nbsp;System.out.println(\"Tickets available\");<br>} else {<br>&nbsp;&nbsp;System.out.println(\"Sold out\");<br>}</code>",
    options: [
      "Tickets available",
      "Sold out",
      "Nothing"
    ],
    correct: 0
  },
  {
    question: "Children under 12 or people over 65 get a cheaper ticket. But a 70-year-old pays full price. What is wrong?<br><code class='codeblock notranslate'>if (age &lt; 12 &amp;&amp; age &gt; 65) {<br>&nbsp;&nbsp;System.out.println(\"Cheaper ticket\");<br>}</code>",
    options: [
      "<code class='w3-codespan notranslate'>&amp;&amp;</code> should be <code class='w3-codespan notranslate'>||</code>",
      "<code class='w3-codespan notranslate'>&lt;</code> should be <code class='w3-codespan notranslate'>&gt;</code>",
      "Nothing is wrong"
    ],
    correct: 0
  },
  {
    draganddroptext: "<code class='notranslate'>if (___isMember) {<br>&nbsp;&nbsp;System.out.println(\"Join today and get free popcorn!\");<br>}</code>",
    draganddropquestion: "The offer should only be shown to people who are not members. Drag and drop the missing operator.",
    options: ["!", "&amp;&amp;", "||"],
    correct: [0]
  }
]
