qobjects = [
  {
    draganddroptext: "<code>___ &lt;typename T&gt;<br>T add(T a, T b) {<br>&nbsp;&nbsp;return a + b;<br>}</code>",
    draganddropquestion: "Drag and drop the correct keyword to declare a function template.",
    options: ["class", "function", "template", "typename", "generic"],
    correct: [2]
  },
  {
    question: "In the function template <code class='w3-codespan'>template &lt;typename T&gt;</code>, what does <code class='w3-codespan'>T</code> represent?",
    options: [
      "A constant value",
      "A placeholder for a data type",
      "A function name",
      "A template keyword"
    ],
    correct: 1
  },
  {
    draganddroptext: "<code>Box&lt;___&gt; intBox(50);</code>",
    draganddropquestion: "Drag and drop the correct type name to create a Box object that stores an integer.",
    options: ["T", "int", "string", "float", "char"],
    correct: [1]
  },
  {
    question: "True or False:<br>C++ templates allow you to write a single function or class that works with multiple data types.",
    options: [
      "True",
      "False"
    ],
    correct: 0
  },
  {
    question: "What is a key advantage of using templates?",
    options: [
      "They make code longer but more descriptive",
      "They avoid repeating the same logic for different types",
      "They automatically make code faster",
      "They convert all types to strings"
    ],
    correct: 1
  }
]
