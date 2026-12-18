qobjects = [
  {
    question: "Why does this loop run faster than <code class='w3-codespan'>for (let i = 0; i &lt; arr.length; i++)</code>?<br><code class='codeblock'>let l = arr.length;<br>for (let i = 0; i &lt; l; i++) {<br>&nbsp;&nbsp;x += arr[i];<br>}</code>",
    options: [
      "It uses <code>let</code> instead of <code>var</code>",
      "It reads the length property only once, outside the loop",
      "It runs the loop fewer times"
    ],
    correct: 1
  },
  {
    fillintheblanks: "exercise_js_performance1.htm"
  },
  {
    question: "Which keyword should you avoid? It slows down the code, and it is not allowed in strict mode.",
    options: [
      "<code>let</code>",
      "<code>const</code>",
      "<code>return</code>",
      "<code>with</code>"
    ],
    correct: 3
  }
]
