qobjects = [
  {
    draganddroptext: "<code>string city = &quot;Paris&quot;;<br>string &amp;destination = ___;</code>",
    draganddropquestion: "Drag and drop the correct variable name so that <code class='w3-codespan'>destination</code> refers to <code class='w3-codespan'>city</code>.",
    options: ["city", "destination", "Paris", "&city"],
    correct: [0]
  },
  {
    draganddroptext: "<code>string city = &quot;Paris&quot;;<br>string &amp;destination = city;<br>___ = &quot;London&quot;;<br>cout &lt;&lt; city; // should print London</code>",
    draganddropquestion: "Drag and drop the correct variable name so assigning through the reference updates the original.",
    options: ["destination", "city", "&city", "\"London\""],
    correct: [0]
  },
  {
    question: "What is a reference variable in C++?",
    options: [
      "A reference to an existing variable",
      "A copy of a variable",
      "A variable that stores a constant",
      "A pointer to a variable"
    ],
    correct: 0
  },
  {
    fillintheblanks: "exercise_references1.htm"
  },
  {
    question: "What will be the output of this code?<br><code class='codeblock'>string food = \"Pizza\";<br>string &meal = food;<br>cout &lt;&lt; meal;</code>",
    options: [
      "Pizza",
      "food",
      "&food",
      "meal"
    ],
    correct: 0
  }
]
