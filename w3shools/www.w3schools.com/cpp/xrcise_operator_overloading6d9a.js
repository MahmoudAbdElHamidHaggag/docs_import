qobjects = [
  {
    question: "<code class='w3-codespan notranslate'>p1</code> is (1, 2) and <code class='w3-codespan notranslate'>p2</code> is (3, 4). What is <code class='w3-codespan notranslate'>p1 + p2</code>?<br><code class='codeblock notranslate'>Point operator+(Point other) {<br>&nbsp;&nbsp;return Point(x + other.x, y + other.y);<br>}</code>",
    options: [
      "(4, 6)",
      "(3, 4)",
      "(2, 2)"
    ],
    correct: 0
  },
  {
    draganddroptext: "<code class='notranslate'>Point ___(Point other) {<br>&nbsp;&nbsp;return Point(x + other.x, y + other.y);<br>}</code>",
    draganddropquestion: "Drag and drop the method name that makes <code class='w3-codespan notranslate'>p1 + p2</code> work for two points.",
    options: ["operator+", "plus", "add+"],
    correct: [0]
  },
  {
    draganddroptext: "<code class='notranslate'>___ operator==(Point other) {<br>&nbsp;&nbsp;return x == other.x &amp;&amp; y == other.y;<br>}</code>",
    draganddropquestion: "Drag and drop the return type, so <code class='w3-codespan notranslate'>p1 == p2</code> can be used in an <code class='w3-codespan notranslate'>if</code> statement.",
    options: ["bool", "Point", "void"],
    correct: [0]
  },
  {
    draganddroptext: "<code class='notranslate'>ostream&amp; operator___(ostream&amp; out, Point p) {<br>&nbsp;&nbsp;out &lt;&lt; \"(\" &lt;&lt; p.x &lt;&lt; \", \" &lt;&lt; p.y &lt;&lt; \")\";<br>&nbsp;&nbsp;return out;<br>}</code>",
    draganddropquestion: "Drag and drop the operator, so <code class='w3-codespan notranslate'>cout</code> can print a <code class='w3-codespan notranslate'>Point</code>.",
    options: ["&lt;&lt;", "&gt;&gt;", "+"],
    correct: [0]
  }
]
