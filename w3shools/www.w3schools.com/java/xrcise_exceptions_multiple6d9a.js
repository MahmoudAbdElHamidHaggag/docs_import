qobjects = [
  {
    question: "What does this code print?<br><code class='codeblock notranslate'>try {<br>&nbsp;&nbsp;int[] scores = {10, 20, 30};<br>&nbsp;&nbsp;System.out.println(scores[5]);<br>} catch (ArithmeticException e) {<br>&nbsp;&nbsp;System.out.println(\"Cannot divide by zero\");<br>} catch (ArrayIndexOutOfBoundsException e) {<br>&nbsp;&nbsp;System.out.println(\"No such score\");<br>}</code>",
    options: [
      "Cannot divide by zero",
      "No such score",
      "Cannot divide by zero<br>No such score"
    ],
    correct: 1
  },
  {
    question: "What does this code print?<br><code class='codeblock notranslate'>try {<br>&nbsp;&nbsp;int coins = 10;<br>&nbsp;&nbsp;int players = 0;<br>&nbsp;&nbsp;System.out.println(coins / players);<br>} catch (ArithmeticException e) {<br>&nbsp;&nbsp;System.out.println(\"Cannot divide by zero\");<br>} catch (Exception e) {<br>&nbsp;&nbsp;System.out.println(\"Something went wrong\");<br>}</code>",
    options: [
      "Cannot divide by zero",
      "Something went wrong",
      "Cannot divide by zero<br>Something went wrong"
    ],
    correct: 0
  },
  {
    question: "What is wrong with this code?<br><code class='codeblock notranslate'>try {<br>&nbsp;&nbsp;int result = 10 / 0;<br>} catch (Exception e) {<br>&nbsp;&nbsp;System.out.println(\"Something went wrong\");<br>} catch (ArithmeticException e) {<br>&nbsp;&nbsp;System.out.println(\"Cannot divide by zero\");<br>}</code>",
    options: [
      "The general <code class='w3-codespan notranslate'>Exception</code> should be caught last",
      "You can only have one <code class='w3-codespan notranslate'>catch</code> block",
      "<code class='w3-codespan notranslate'>10 / 0</code> does not cause an error"
    ],
    correct: 0
  },
  {
    draganddroptext: "<code class='notranslate'>try {<br>&nbsp;&nbsp;int result = 10 / 0;<br>} catch (ArithmeticException e) {<br>&nbsp;&nbsp;System.out.println(\"Cannot divide by zero\");<br>} catch (___ e) {<br>&nbsp;&nbsp;System.out.println(\"Something else went wrong\");<br>}</code>",
    draganddropquestion: "Drag and drop the exception type that catches all other errors.",
    options: ["Exception", "ArithmeticException", "ArrayIndexOutOfBoundsException"],
    correct: [0]
  },
  {
    draganddroptext: "<code class='notranslate'>catch (ArithmeticException ___ ArrayIndexOutOfBoundsException e) {<br>&nbsp;&nbsp;System.out.println(\"Math error or array error\");<br>}</code>",
    draganddropquestion: "Drag and drop the symbol that catches both exceptions in one <code class='w3-codespan notranslate'>catch</code> block.",
    options: ["|", ",", "&amp;&amp;"],
    correct: [0]
  }
]
