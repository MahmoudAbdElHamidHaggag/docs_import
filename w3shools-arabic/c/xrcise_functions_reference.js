qobjects = [
  {
    question: "What will this code print?<br><code class='codeblock'>void addTen(int x) {<br>&nbsp;&nbsp;x = x + 10;<br>}<br><br>int main() {<br>&nbsp;&nbsp;int myNum = 5;<br>&nbsp;&nbsp;addTen(myNum);<br>&nbsp;&nbsp;printf(\"%d\", myNum);<br>&nbsp;&nbsp;return 0;<br>}</code>",
    options: [
      "5",
      "10",
      "15",
      "0"
    ],
    correct: 0
  },
  {
    question: "Which function header lets <code class='w3-codespan'>addTen()</code> change the original variable?",
    options: [
      "<code class='w3-codespan'>void addTen(int x)</code>",
      "<code class='w3-codespan'>void addTen(int *x)</code>",
      "<code class='w3-codespan'>void addTen(int &amp;x)</code>",
      "<code class='w3-codespan'>void addTen(x)</code>"
    ],
    correct: 1
  },
  {
    fillintheblanks: "exercise_functions_reference1.htm"
  },
  {
    question: "What will this code print?<br><code class='codeblock'>void swap(int *a, int *b) {<br>&nbsp;&nbsp;int temp = *a;<br>&nbsp;&nbsp;*a = *b;<br>&nbsp;&nbsp;*b = temp;<br>}<br><br>int main() {<br>&nbsp;&nbsp;int x = 5;<br>&nbsp;&nbsp;int y = 10;<br>&nbsp;&nbsp;swap(&amp;x, &amp;y);<br>&nbsp;&nbsp;printf(\"%d %d\", x, y);<br>&nbsp;&nbsp;return 0;<br>}</code>",
    options: [
      "5 10",
      "10 5",
      "10 10",
      "5 5"
    ],
    correct: 1
  }
]
