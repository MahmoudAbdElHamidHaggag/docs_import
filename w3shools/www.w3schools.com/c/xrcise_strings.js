qobjects = [
  {
    draganddroptext: "<code>int main() {<br>&nbsp;&nbsp;___ greeting[] = \"Hello\";<br>&nbsp;&nbsp;printf(\"%___\", ___);<br>&nbsp;&nbsp;return 0;<br>}</code>",
    draganddropquestion: "Fill in the blanks to declare and print a string in C.",
    options: ["s", "str", "string", "char", "text", "greeting"],
    correct: [3,0,5]
  },
  {
    question: "What is the correct way to declare a string in C with the text 'Hello World'?",
    options: [
      "<code class='w3-codespan'>char greetings = \"Hello World\";</code>",
      "<code class='w3-codespan'>string greetings = \"Hello World\";</code>",
      "<code class='w3-codespan'>char greetings[] = \"Hello World\";</code>",
      "<code class='w3-codespan'>string greetings[] = {'H', 'e', 'l', 'l', 'o', ' ', 'W', 'o', 'r', 'l', 'd'};</code>"
    ],
    correct: 2
  },
  {
    fillintheblanks: "exercise_strings1.htm"
  },
  {
    fillintheblanks: "exercise_strings3.htm"
  },
  {
    question: "Given the following code, what will it print?<br><code class='codeblock'>char greetings[] = \"Hello\";<br>printf(\"%c\", greetings[0]);</code>",
    options: [
      "H",
      "e",
      "Hello",
      "h"
    ],
    correct: 0
  },
  {
    fillintheblanks: "exercise_strings4.htm"
  },
  {
    fillintheblanks: "exercise_strings5.htm"
  },
  {
    question: "What will this code output?<br><code class='codeblock'>char word[] = \"Cat\";<br>word[2] = 'r';<br>printf(\"%s\", word);</code>",
    options: [
      "Cat",
      "Crt",
      "Car",
      "Cr"
    ],
    correct: 2
  }
]
