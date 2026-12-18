qobjects = [
  {
    draganddroptext: "<code>static ___ addNumbers(int x, int y) {<br>&nbsp;&nbsp;___ x + y;<br>}</code>",
    draganddropquestion: "Fill in the blanks to declare a method that returns an integer sum of two numbers.",
    options: ["int", "String", "return", "void"],
    correct: [0, 2]
  },
  {
    draganddroptext: "<code>static int addNumbers(int x, int y) {<br>&nbsp;&nbsp;return x + y;<br>}<br><br>public static void main(String[] args) {<br>&nbsp;&nbsp;int result = ___(5, ___);<br>&nbsp;&nbsp;System.out.println(result);<br>}</code>",
    draganddropquestion: "Fill in the blanks to call the method and store the return value.",
    options: ["addNumbers", "3", "result", "return"],
    correct: [0, 1]
  },
  {
    draganddroptext: "<code>static ___ greet(String name) {<br>&nbsp;&nbsp;___ \"Hello \" + name;<br>}<br><br>public static void main(String[] args) {<br>&nbsp;&nbsp;String message = greet(\"Liam\");<br>&nbsp;&nbsp;System.out.println(message);<br>}</code>",
    draganddropquestion: "Fill in the blanks to declare a method that returns a greeting message as text.",
    options: ["int", "String", "return", "void"],
    correct: [1, 2]
  }, 
  {
    question: "Which keyword indicates that a method should not return a value?",
    options: [
      "return", 
      "noreturn", 
      "void", 
      "empty"
    ],
    correct: 2
  },
  {
    question: "Which keyword indicates that a method should return a value?",
    options: [
      "return", 
      "noreturn", 
      "void", 
      "empty"
    ],
    correct: 0
  },
  {
    fillintheblanks: "exercise_methods4.htm"
  },
  {
    question: "What is the output of the following code?<br><code class='codeblock'>public class Main {<br>&nbsp;&nbsp;static int myMethod(int x, int y) {<br>&nbsp;&nbsp;&nbsp;&nbsp;return x + y;<br>&nbsp;&nbsp;}<br><br>&nbsp;&nbsp;public static void main(String[] args) {<br>&nbsp;&nbsp;&nbsp;&nbsp;int z = myMethod(5, 3);<br>&nbsp;&nbsp;&nbsp;&nbsp;System.out.println(z);<br>&nbsp;&nbsp;}<br>}</code>",
    options: [
      "5,3", 
      "8",
      "15",
      "53",
      "Error"
    ],
    correct: 1
  }
]
