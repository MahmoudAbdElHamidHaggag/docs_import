qobjects = [
  {
    question: "What does a function pointer store?",
    options: [
      "The return value of a function",
      "The address of a function",
      "The parameters of a function",
      "The name of a function as text"
    ],
    correct: 1
  },
  {
    question: "Which line declares a pointer to a function that takes two <code class='w3-codespan'>int</code> values and returns an <code class='w3-codespan'>int</code>?",
    options: [
      "<code class='w3-codespan'>int *ptr(int, int);</code>",
      "<code class='w3-codespan'>int (*ptr)(int, int);</code>",
      "<code class='w3-codespan'>int ptr*(int, int);</code>",
      "<code class='w3-codespan'>(int *ptr)(int, int);</code>"
    ],
    correct: 1
  },
  {
    question: "What will this code print?<br><code class='codeblock'>int add(int a, int b) { return a + b; }<br>int multiply(int a, int b) { return a * b; }<br><br>int main() {<br>&nbsp;&nbsp;int (*ptr)(int, int) = multiply;<br>&nbsp;&nbsp;printf(\"%d\", ptr(4, 5));<br>&nbsp;&nbsp;return 0;<br>}</code>",
    options: [
      "9",
      "20",
      "45",
      "An error"
    ],
    correct: 1
  },
  {
    question: "What is a callback function?",
    options: [
      "A function that is passed to another function, and called from there",
      "A function that calls itself",
      "A function that returns a pointer",
      "A function without parameters"
    ],
    correct: 0
  }
]
