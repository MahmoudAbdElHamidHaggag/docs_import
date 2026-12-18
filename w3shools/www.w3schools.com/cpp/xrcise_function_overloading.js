qobjects = [
  {
    draganddroptext: "<code>void greet() {<br>&nbsp;&nbsp;cout &lt;&lt; \"Hello!\";<br>}<br><br>void greet(string name) {<br>&nbsp;&nbsp;cout &lt;&lt; \"Hello, \" &lt;&lt; name;<br>}<br><br>int main() {<br>&nbsp;&nbsp;greet(___);<br>&nbsp;&nbsp;return 0;<br>}</code>",
    draganddropquestion: "Drag and drop the correct argument to call the overloaded function that greets by name.",
    options: ["\"Jenny\"", "Hello!", "name", "greet"],
    correct: [0]
  },  
  {
    question: "What is function overloading in C++?",
    options: [
      "A function that always returns the same result",
      "Using multiple variables in a single function",
      "A method to automatically generate functions",
      "Creating multiple functions with the same name but different parameters"
    ],
    correct: 3
  },
  {
    question: "True or False:<br>Multiple functions can have the same name as long as the number and/or type of parameters are different.",
    options: [
      "True",
      "False"
    ],
    correct: 0
  },
  {
    question: "Which syntax correctly overloads a function named <code class='w3-codespan'>add</code> to accept two integers and two doubles?",
    options: [
      "<code class='w3-codespan'>void add(int x, double y);</code><br><code class='w3-codespan'>int add(double x, int y);</code>",
      "<code class='w3-codespan'>int add(int, double);</code><br><code class='w3-codespan'>double add(double, int);</code>",
      "<code class='w3-codespan'>int add(int x, int y);</code><br><code class='w3-codespan'>double add(double x, double y);</code>",
      "<code class='w3-codespan'>add(int x, int y);</code><br><code class='w3-codespan'>add(double x, double y);</code>"
    ],
    correct: 2
  }
]
