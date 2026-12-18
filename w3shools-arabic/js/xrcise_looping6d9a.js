qobjects = [
  {
    question: "Look at this for loop:<br><code class='codeblock'>for (let i = 0; i &lt; 5; i++) {<br>&nbsp;&nbsp;text += i;<br>}</code><br>When is <code class='w3-codespan'>i++</code> executed?",
    options: [
      "One time, before the loop starts",
      "Only one time, when the loop ends",
      "Every time after the code block has been executed"
    ],
    correct: 2
  },
  {
    draganddroptext: "<code class='codeblock'>for (let key ___ person) {<br>&nbsp;&nbsp;text += person[key];<br>}<br>for (let value ___ fruits) {<br>&nbsp;&nbsp;text += value;<br>}</code>",
    draganddropquestion: "<code class='w3-codespan'>person</code> is an object and <code class='w3-codespan'>fruits</code> is an array. Insert the missing keywords to loop over the keys of <code class='w3-codespan'>person</code> and the values of <code class='w3-codespan'>fruits</code>.",
    options: [
      "<code>of</code>",
      "<code>on</code>",
      "<code>in</code>",
      "<code>at</code>",
      "<code>from</code>",
      "<code>each</code>"
    ],
    correct: [2, 0]
  },
  {
    fillintheblanks: "exercise_js_looping1.htm"
  }
]
