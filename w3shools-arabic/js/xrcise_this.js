qobjects = [
  {
    question: "True or False.<br>You cannot change the value of <code class='w3-codespan'>this</code>.",
    options: [
      "True",
      "False"
    ],
    correct: 0
  },
  {
    question: "What does <code class='w3-codespan'>this</code> refer to when used in an object method?",
    options: [
      "The global object [object Window]",
      "The object that the method belongs to."
    ],
    correct: 1
  },
  {
    question: "Consider the following code?<br><code class='codeblock'>&lt;button onclick='this.style.display=\"none\"'>OK&lt;/button></code><br>What object does <code class='w3-codespan'>this</code> refer to?",
    options: [
      "The global object [object Window]",
      "The button element",
      "The body element"
    ],
    correct: 1
  },
  {
    question: "What does <code class='w3-codespan'>this</code> refer to inside an object method?<br><code class='codeblock'>const person = {<br>&nbsp;&nbsp;name: \"Anna\",<br>&nbsp;&nbsp;show() { return this.name; }<br>};<br><br>let x = person.show();</code>",
    options: [
      "The <code>person</code> object, so <code>x</code> is \"Anna\"",
      "The global object, so <code>x</code> is <code>undefined</code>",
      "The <code>show</code> function itself"
    ],
    correct: 0
  }
]