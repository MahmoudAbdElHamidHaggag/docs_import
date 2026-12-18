qobjects = [
  {
    draganddroptext: "<code class='codeblock'>#container {<br>&nbsp;&nbsp;width: 400px;<br>&nbsp;&nbsp;height: 400px;<br>&nbsp;&nbsp;position: ___;<br>}<br><br>#animate {<br>&nbsp;&nbsp;width: 50px;<br>&nbsp;&nbsp;height: 50px;<br>&nbsp;&nbsp;position: ___;<br>}</code>",
    draganddropquestion: "Insert the position values this page uses for the animation container and for the animated element.",
    options: [
      "<code>static</code>",
      "<code>absolute</code>",
      "<code>fixed</code>",
      "<code>relative</code>",
      "<code>sticky</code>"
    ],
    correct: [3, 1]
  },
  {
    fillintheblanks: "exercise_js_htmldom_animate1.htm"
  },
  {
    question: "How are JavaScript animations done?",
    options: [
      "By reloading the page many times",
      "By adding a new element for each frame",
      "By programming gradual changes in an element's style, called by a timer",
      "By changing the id of the element every second"
    ],
    correct: 2
  }
]
