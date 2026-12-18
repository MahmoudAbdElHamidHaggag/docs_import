qobjects = [
  {
    draganddroptext: "<code>___ &lt;iostream&gt;</code>",
    draganddropquestion: "Drag and drop the missing piece to include the iostream header file.",
    options: ["#include", "using namespace", "int main", "std::cout"],
    correct: [0]
  },
  {
    question: "What is <code class='w3-codespan'>#include &lt;iostream&gt;</code>?",
    options: [
      "An object",
      "A header file library",      
      "A namespace",
      "A function"      
    ],
    correct: 1
  },
  {
    question: "True or False:<br>C++ is case-sensitive: <code class='w3-codespan'>main</code> and <code class='w3-codespan'>Main</code> have different meanings.",
    options: [
      "True",      
      "False"
    ],
    correct: 0
  },
  {
    fillintheblanks: "exercise_syntax1.htm"
  },
  {
    draganddroptext: "<code>___ std;</code>",
    draganddropquestion: "Drag and drop the correct statement to avoid prefixing standard library objects with <code class='w3-codespan'>std::</code>.",
    options: ["using namespace", "#include", "int main", "cout"],
    correct: [0]
  },
  {
    question: "What is the output of the following code?<br><code class='codeblock'>#include &lt;iostream&gt;<br><br>int main() {<br>&nbsp;&nbsp;std::cout &lt;&lt; \"Hello World!\";<br>&nbsp;&nbsp;return 0;<br>}</code>",
    options: [
      "Error because it is missing <code class='w3-codespan'>using namespace std;</code>",      
      "Error because it uses <code class='w3-codespan'>std::</code>",      
      "Hello World!",      
      "std"    
    ],
    correct: 2
  }
]
