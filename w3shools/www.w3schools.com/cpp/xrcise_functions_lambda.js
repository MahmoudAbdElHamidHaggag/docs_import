qobjects = [
  {
    draganddroptext: "<code>int main() {<br>&nbsp;&nbsp;auto message = ___() {<br>&nbsp;&nbsp;&nbsp;&nbsp;cout << \"Hello World!\\n\";<br>&nbsp;&nbsp;};<br><br>&nbsp;&nbsp;message();<br>&nbsp;&nbsp;return 0;<br>}</code>",
    draganddropquestion: "Fill in the correct syntax to declare a basic lambda function with no parameters.",
    options: ["[]", "()", "{}", "[ ]"],
    correct: [0]
  },

  {
    draganddroptext: "<code>int main() {<br>&nbsp;&nbsp;auto add = [](int a, int b) {<br>&nbsp;&nbsp;&nbsp;&nbsp;return ___ + ___;<br>&nbsp;&nbsp;};<br><br>&nbsp;&nbsp;cout << add(3, 4);<br>&nbsp;&nbsp;return 0;<br>}</code>",
    draganddropquestion: "Complete the lambda so it returns the sum of its two parameters.",
    options: ["a", "b", "x", "y"],
    correct: [0, 1]
  },

  {
    draganddroptext: "<code>void myFunction(function&lt;void()&gt; func) {<br>&nbsp;&nbsp;func();<br>&nbsp;&nbsp;func();<br>}<br><br>int main() {<br>&nbsp;&nbsp;auto message = []() {<br>&nbsp;&nbsp;&nbsp;&nbsp;cout << \"Hello World!\\n\";<br>&nbsp;&nbsp;};<br><br>&nbsp;&nbsp;___(message);<br>&nbsp;&nbsp;return 0;<br>}</code>",
    draganddropquestion: "Fill in the correct function name to pass the lambda as an argument.",
    options: ["myFunction", "message", "func", "lambda"],
    correct: [0]
  },

  {
    draganddroptext: "<code>int main() {<br>&nbsp;&nbsp;for (int i = 1; i <= 3; i++) {<br>&nbsp;&nbsp;&nbsp;&nbsp;auto show = [i]() {<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;cout << \"Number: \" << ___ << \"\\n\";<br>&nbsp;&nbsp;&nbsp;&nbsp;};<br>&nbsp;&nbsp;&nbsp;&nbsp;show();<br>&nbsp;&nbsp;}<br>&nbsp;&nbsp;return 0;<br>}</code>",
    draganddropquestion: "Fill in the blank so the lambda prints the loop variable.",
    options: ["x", "num", "count", "i"],
    correct: [3]
  },
  {
    question: "Given:<br><code class='codeblock'>auto add = [](int a, int b) {<br>&nbsp;&nbsp;return a + b;<br>};<br><br>cout &lt;&lt; add(3, 4);</code><br>What is the output?",
    options: [
      "34",
      "7",
      "3",
      "4"
    ],
    correct: 1
  },
  {
    draganddroptext: "To capture a variable <code class='w3-codespan'>x</code> by reference, write: [___x]().",
    draganddropquestion: "Drag and drop the correct symbol.",
    options: ["#", "*", "=", "&", "%"],
    correct: [3]
  },
  {
    question: "When is a lambda a good fit?",
    options: [
      "When the logic is long and complex",
      "When you need a function that's reused across many files",
      "When you only need the function once and it's short",
      "When the function must be <code class='w3-codespan'>virtual</code>"
    ],
    correct: 2
  }
]
