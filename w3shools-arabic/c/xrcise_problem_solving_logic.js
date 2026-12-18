qobjects = [
  {
    draganddroptext: "<code class='notranslate'>if (points &gt;= ___) {<br>&nbsp;&nbsp;printf(\"Gold medal\");<br>} else if (points &gt;= ___) {<br>&nbsp;&nbsp;printf(\"Silver medal\");<br>}</code>",
    draganddropquestion: "In a game, 75 points or more gives a gold medal, and 50 points or more gives a silver medal. Drag and drop the numbers into the right place.",
    options: ["50", "75"],
    correct: [1,0]
  },
  {
    question: "A player has 95 points. What does this code print?<br><code class='codeblock notranslate'>if (points &gt;= 50) {<br>&nbsp;&nbsp;printf(\"Silver medal\");<br>} else if (points &gt;= 75) {<br>&nbsp;&nbsp;printf(\"Gold medal\");<br>}</code>",
    options: [
      "Silver medal",
      "Gold medal",
      "Silver medal and Gold medal"
    ],
    correct: 0
  },
  {
    question: "This code should count the players with 70 points or more. What is wrong?<br><code class='codeblock notranslate'>if (points &lt;= 70) {<br>&nbsp;&nbsp;count++;<br>}</code>",
    options: [
      "<code class='w3-codespan notranslate'>&lt;=</code> should be <code class='w3-codespan notranslate'>&gt;=</code>",
      "<code class='w3-codespan notranslate'>count++</code> should be <code class='w3-codespan notranslate'>count--</code>",
      "Nothing is wrong"
    ],
    correct: 0
  },
  {
    draganddroptext: "<code class='notranslate'>int total = 0;<br>for (int i = 0; i &lt; 3; i++) {<br>&nbsp;&nbsp;total ___ coins[i];<br>}</code>",
    draganddropquestion: "Collect all the coins! Drag and drop the operator that adds each coin to <code class='w3-codespan notranslate'>total</code>.",
    options: ["=", "+=", "=="],
    correct: [1]
  },
  {
    question: "Who has the high score? What does this code print?<br><code class='codeblock notranslate'>int scores[] = {72, 95, 61};<br>int best = scores[0];<br>for (int i = 0; i &lt; 3; i++) {<br>&nbsp;&nbsp;if (scores[i] &gt; best) {<br>&nbsp;&nbsp;&nbsp;&nbsp;best = scores[i];<br>&nbsp;&nbsp;}<br>}<br>printf(\"High score: %d\", best);</code>",
    options: [
      "High score: 72",
      "High score: 95",
      "High score: 61"
    ],
    correct: 1
  }
]
