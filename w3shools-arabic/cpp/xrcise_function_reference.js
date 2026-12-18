qobjects = [
  {
    draganddroptext: "<code>void changeValue(int &num) {<br>&nbsp;&nbsp;num = 100;<br>}<br><br>int main() {<br>&nbsp;&nbsp;int value = 50;<br>&nbsp;&nbsp;___(value);<br>&nbsp;&nbsp;cout &lt;&lt; value;<br>&nbsp;&nbsp;return 0;<br>}</code>",
    draganddropquestion: "Drag and drop the correct function name to pass <code class='w3-codespan'>value</code> by reference so it changes to <code class='w3-codespan'>100</code>.",
    options: ["changeValue", "modifyString", "passByReference", "main"],
    correct: [0]
  },
  {
    question: "True or False:<br>Passing a variable by reference allows a function to modify its original value.",
    options: [
      "True",
      "False"
    ],
    correct: 0
  },
  {
    question: "Which syntax correctly passes an integer by reference?",
    options: [
      "<code class='w3-codespan'>void myFunction(int x)</code>",
      "<code class='w3-codespan'>void myFunction(&x)</code>",
      "<code class='w3-codespan'>void myFunction(ref int x)</code>",
      "<code class='w3-codespan'>void myFunction(int &x)</code>"
    ],
    correct: 3
  },
  {
    question: "Which syntax correctly passes a string by reference?",
    options: [
      "<code class='w3-codespan'>void modifyString(string &str)</code>",
      "<code class='w3-codespan'>void modifyString(string *str)</code>",
      "<code class='w3-codespan'>void modifyString(ref string str)</code>",
      "<code class='w3-codespan'>void modifyString(&string str)</code>"
    ],
    correct: 0
  }
]
