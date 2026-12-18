qobjects = [
  {
    draganddroptext: "<code>___ myText = ___;<br>cout &lt;&lt; myText;</code>",
    draganddropquestion: "Drag and drop the correct type and value to store the text <code class='w3-codespan'>Hello</code>.",
    options: ["char", "\"Hello\"", "'Hello'", "string", "Hello"],
    correct: [3, 1]
  },
  {
    draganddroptext: "<code>___<br>using namespace std;<br><br>int main() {<br>&nbsp;&nbsp;string name = \"John\";<br>&nbsp;&nbsp;cout &lt;&lt; name;<br>}</code>",
    draganddropquestion: "Drag and drop the correct preprocessor directive to include the header needed for strings.",
    options: ["#include &lt;string&gt;", "#include &lt;iostream&gt;", "#include &lt;cstring&gt;", "#include &lt;text&gt;"],
    correct: [0]
  },
  {
    question: "What data type is used to store a sequence of characters?",
    options: [
      "<code class='w3-codespan'>string</code>",
      "<code class='w3-codespan'>char</code>",
      "<code class='w3-codespan'>text</code>",
      "<code class='w3-codespan'>word</code>"
    ],
    correct: 0
  },
  {
    question: "How should a string be written when using the <code class='w3-codespan'>string</code> data type?",
    options: [
      "Surrounded by single quotes ('')",
      "Surrounded by double quotes (\"\")",
      "Surrounded by curly braces ({})",
      "No quotes needed"
    ],
    correct: 1
  },
  {
    question: "Which header file should be included to use strings?",
    options: [
      "<code class='w3-codespan'>&lt;string&gt;</code>",
      "<code class='w3-codespan'>&lt;char&gt;</code>",
      "<code class='w3-codespan'>&lt;cstring&gt;</code>",
      "<code class='w3-codespan'>&lt;text&gt;</code>"
    ],
    correct: 0
  },
  {
    question: "What will be the output of the following code?<br><code class='codeblock'>string greeting = \"Hello\";<br>cout &lt;&lt; greeting;</code>",
    options: [
      "Hello",
      "\"Hello\"",
      "greeting",
      "Error"
    ],
    correct: 0
  }
]
