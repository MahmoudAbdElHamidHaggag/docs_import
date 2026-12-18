qobjects = [
  {
    draganddroptext: "<code>#include &lt;stdio.h&gt;<br><br>int main() {<br>&nbsp;&nbsp;int x = 5___<br>&nbsp;&nbsp;printf(\"%d\", x);<br>&nbsp;&nbsp;return 0;<br>}</code>",
    draganddropquestion: "Drag and drop the correct symbol to fix the missing semicolon compile-time error.",
    options: [".", ";", ","],
    correct: [1]
  },
  {
    question: "What type of error occurs if you try to compile code that contains undeclared variables?",
    options: [
      "Compile-time error",
      "Runtime error",
      "Logical error",
      "Syntax warning"
    ],
    correct: 0
  },
  {
    question: "What happens if you divide an integer by zero in C?",
    options: [
      "It prints 0",
      "It results in undefined behavior and may crash",
      "It sets the value to infinity",
      "It ignores the division"
    ],
    correct: 1
  },
  {
    draganddroptext: "<code>#include &lt;stdio.h&gt;<br><br>int main() {<br>&nbsp;&nbsp;int numbers[3] = {1, 2, 3};<br>&nbsp;&nbsp;printf(\"%d\\n\", numbers[___]);<br>&nbsp;&nbsp;return 0;<br>}</code>",
    draganddropquestion: "Drag and drop the invalid index value that would cause an out-of-bounds array access.",
    options: ["0", "2", "8", "1"],
    correct: [2]
  },
  {
    question: "Which of the following is NOT a good habit to avoid C errors?",
    options: [
      "Always initialize variables",
      "Use meaningful variable names",
      "Keep functions long and complex",
      "Read error messages carefully"
    ],
    correct: 2
  }
]
