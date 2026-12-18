qobjects = [
  {
    question: "Which code displays \"John Doe\" with the getter in this object?<br><code class='codeblock'>const person = {<br>&nbsp;&nbsp;firstName: \"John\",<br>&nbsp;&nbsp;lastName: \"Doe\",<br>&nbsp;&nbsp;get fullName() {<br>&nbsp;&nbsp;&nbsp;&nbsp;return this.firstName + \" \" + this.lastName;<br>&nbsp;&nbsp;}<br>};</code>",
    options: [
      "<code>person.fullName()</code>",
      "<code>person.fullName</code>",
      "<code>person.get.fullName</code>",
      "<code>person.get(fullName)</code>"
    ],
    correct: 1
  },
  {
    fillintheblanks: "exercise_js_object_accessors1.htm"
  },
  {
    question: "What is the value of <code class='w3-codespan'>person.language</code> after this code runs?<br><code class='codeblock'>const person = {<br>&nbsp;&nbsp;language: \"\",<br>&nbsp;&nbsp;set lang(lang) {<br>&nbsp;&nbsp;&nbsp;&nbsp;this.language = lang.toUpperCase();<br>&nbsp;&nbsp;}<br>};<br><br>person.lang = \"en\";</code>",
    options: [
      "<code>\"\"</code>",
      "<code>\"en\"</code>",
      "<code>undefined</code>",
      "<code>\"EN\"</code>"
    ],
    correct: 3
  }
]
