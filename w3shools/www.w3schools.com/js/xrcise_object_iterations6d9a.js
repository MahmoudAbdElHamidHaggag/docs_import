qobjects = [
  {
    question: "What is the value of <code class='w3-codespan'>keys</code> after this code runs?<br><code class='codeblock'>const person = {firstName:\"John\", age:50};<br>const keys = Object.keys(person);</code>",
    options: [
      "<code>[\"John\", 50]</code>",
      "<code>2</code>",
      "<code>[\"firstName\", \"age\"]</code>",
      "<code>[[\"firstName\", \"John\"], [\"age\", 50]]</code>"
    ],
    correct: 2
  },
  {
    fillintheblanks: "exercise_js_object_iterations1.htm"
  },
  {
    question: "What is the value of <code class='w3-codespan'>myObj.pears</code> after this code runs?<br><code class='codeblock'>const fruits = [<br>&nbsp;&nbsp;[\"apples\", 300],<br>&nbsp;&nbsp;[\"pears\", 900]<br>];<br>const myObj = Object.fromEntries(fruits);</code>",
    options: [
      "<code>900</code>",
      "<code>300</code>",
      "<code>\"pears\"</code>",
      "<code>undefined</code>"
    ],
    correct: 0
  },
  {
    question: "In which group does <code class='w3-codespan'>Object.groupBy()</code> put the kiwi?<br><code class='codeblock'>const fruits = [<br>&nbsp;&nbsp;{name:\"apples\", quantity:300},<br>&nbsp;&nbsp;{name:\"kiwi\", quantity:150}<br>];<br><br>function myCallback({ quantity }) {<br>&nbsp;&nbsp;return quantity &gt; 200 ? \"ok\" : \"low\";<br>}<br><br>const result = Object.groupBy(fruits, myCallback);</code>",
    options: [
      "<code>result.ok</code>",
      "<code>result.low</code>",
      "<code>result.kiwi</code>"
    ],
    correct: 1
  }
]
