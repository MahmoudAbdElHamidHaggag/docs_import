qobjects = [
  {
    question: "Why does this code NOT remove the click listener?<br><code class='codeblock'>btn.addEventListener(\"click\", function () {<br>&nbsp;&nbsp;count++;<br>});<br><br>btn.removeEventListener(\"click\", function () {<br>&nbsp;&nbsp;count++;<br>});</code>",
    options: [
      "<code>removeEventListener()</code> only works for mouse events",
      "You must use the same named function that you used to add the listener",
      "The event name must be <code>\"onclick\"</code>"
    ],
    correct: 1
  },
  {
    fillintheblanks: "exercise_js_events_management1.htm"
  },
  {
    draganddroptext: "<code class='codeblock'>// Let test listen for click<br>test.___(\"click\", myFunction);<br><br>// Stop test from listening for click<br>test.___(\"click\", myFunction);</code>",
    draganddropquestion: "Insert the missing methods: first add a click listener to test, then remove it again.",
    options: [
      "<code>removeEventListener</code>",
      "<code>onclick</code>",
      "<code>addEventListener</code>",
      "<code>deleteEventListener</code>",
      "<code>preventDefault</code>"
    ],
    correct: [2, 0]
  }
]
