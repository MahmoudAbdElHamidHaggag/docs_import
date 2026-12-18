qobjects = [
  {
    question: "What is the value of <code class='w3-codespan'>result[1]</code>?<br><code class='codeblock'>let text = \"Alice loves Bob\";<br>const pattern = /(\\w+) loves (\\w+)/;<br>let result = text.match(pattern);</code>",
    options: [
      "<code>\"Alice loves Bob\"</code>",
      "<code>\"Alice\"</code>",
      "<code>\"Bob\"</code>",
      "<code>\"loves\"</code>"
    ],
    correct: 1
  },
  {
    fillintheblanks: "exercise_js_regexp_groups1.htm"
  },
  {
    question: "Which group syntax groups <code class='w3-codespan'>x</code> without remembering (capturing) the match?",
    options: [
      "<code>(x)</code>",
      "<code>(?&lt;name&gt;x)</code>",
      "<code>[x]</code>",
      "<code>(?:x)</code>"
    ],
    correct: 3
  }
]
