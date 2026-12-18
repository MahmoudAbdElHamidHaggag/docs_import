qobjects = [
  {
    question: "Which two methods can call an object method with another object as argument?",
    options: [
      "<code>get()</code> and <code>set()</code>",
      "<code>push()</code> and <code>pop()</code>",
      "<code>call()</code> and <code>apply()</code>",
      "<code>keys()</code> and <code>values()</code>"
    ],
    correct: 2
  },
  {
    draganddroptext: "<code class='codeblock'>let fullName = ___.fullName.___(___);</code>",
    draganddropquestion: "Consider the following objects:<br><code class='codeblock'>const person = {<br>&nbsp;&nbsp;firstName: \"John\",<br>&nbsp;&nbsp;lastName: \"Doe\",<br>&nbsp;&nbsp;fullName: function() {<br>&nbsp;&nbsp;&nbsp;&nbsp;return this.firstName + \" \" + this.lastName;<br>&nbsp;&nbsp;}<br>};<br>const member = {<br>&nbsp;&nbsp;firstName: \"Hege\",<br>&nbsp;&nbsp;lastName: \"Nilsen\"<br>};</code><br>Use the <code class='w3-codespan'>bind()</code> method, so that <code class='w3-codespan'>member</code> borrows the <code class='w3-codespan'>fullName</code> method from <code class='w3-codespan'>person</code>.",
    options: [
      "<code>member</code>",
      "<code>call</code>",
      "<code>this</code>",
      "<code>person</code>",
      "<code>bind</code>",
      "<code>fullName</code>"
    ],
    correct: [3, 4, 0]
  },
  {
    question: "Which object does <code class='w3-codespan'>this</code> refer to inside <code class='w3-codespan'>fullName</code>, when the last line runs?<br><code class='codeblock'>const person1 = {<br>&nbsp;&nbsp;fullName: function() {<br>&nbsp;&nbsp;&nbsp;&nbsp;return this.firstName + \" \" + this.lastName;<br>&nbsp;&nbsp;}<br>};<br>const person2 = {firstName:\"John\", lastName:\"Doe\"};<br><br>person1.fullName.call(person2);</code>",
    options: [
      "<code>person1</code>",
      "<code>person2</code>",
      "The global object"
    ],
    correct: 1
  }
]
