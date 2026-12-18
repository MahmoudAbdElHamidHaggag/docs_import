qobjects = [
  {
    question: "What does this code print?<br><code class='codeblock notranslate'>boolean hasKey = true;<br>int coins = 50;<br>if (hasKey) {<br>&nbsp;&nbsp;System.out.println(\"You open the door.\");<br>&nbsp;&nbsp;if (coins &gt;= 100) {<br>&nbsp;&nbsp;&nbsp;&nbsp;System.out.println(\"You buy the sword!\");<br>&nbsp;&nbsp;}<br>}</code>",
    options: [
      "You open the door.",
      "You open the door.<br>You buy the sword!",
      "Nothing"
    ],
    correct: 0
  },
  {
    question: "Now the player has no key. What does this code print?<br><code class='codeblock notranslate'>boolean hasKey = false;<br>int coins = 150;<br>if (hasKey) {<br>&nbsp;&nbsp;System.out.println(\"You open the door.\");<br>&nbsp;&nbsp;if (coins &gt;= 100) {<br>&nbsp;&nbsp;&nbsp;&nbsp;System.out.println(\"You buy the sword!\");<br>&nbsp;&nbsp;}<br>}</code>",
    options: [
      "You buy the sword!",
      "You open the door.<br>You buy the sword!",
      "Nothing"
    ],
    correct: 2
  },
  {
    draganddroptext: "<code class='notranslate'>if (age &gt;= 18) {<br>&nbsp;&nbsp;___ (isCitizen) {<br>&nbsp;&nbsp;&nbsp;&nbsp;System.out.println(\"You can vote!\");<br>&nbsp;&nbsp;}<br>}</code>",
    draganddropquestion: "Drag and drop the missing keyword, so the program also checks if the person is a citizen.",
    options: ["for", "if", "else"],
    correct: [1]
  },
  {
    question: "Only players with the key should be able to buy the sword. But a player with no key can still buy it. What is wrong?<br><code class='codeblock notranslate'>if (hasKey) {<br>&nbsp;&nbsp;System.out.println(\"You open the door.\");<br>}<br>if (coins &gt;= 100) {<br>&nbsp;&nbsp;System.out.println(\"You buy the sword!\");<br>}</code>",
    options: [
      "The coins check should be inside the <code class='w3-codespan notranslate'>if (hasKey)</code> block",
      "<code class='w3-codespan notranslate'>&gt;=</code> should be <code class='w3-codespan notranslate'>&gt;</code>",
      "Nothing is wrong"
    ],
    correct: 0
  },
  {
    draganddroptext: "<code class='notranslate'>if (hasKey) {<br>&nbsp;&nbsp;if (coins &gt;= 100) {<br>&nbsp;&nbsp;&nbsp;&nbsp;System.out.println(\"You buy the sword!\");<br>&nbsp;&nbsp;} ___ {<br>&nbsp;&nbsp;&nbsp;&nbsp;System.out.println(\"Not enough coins.\");<br>&nbsp;&nbsp;}<br>}</code>",
    draganddropquestion: "Drag and drop the missing keyword, so the game prints \"Not enough coins.\" when the player has less than 100 coins.",
    options: ["else", "if", "while"],
    correct: [0]
  }
]
