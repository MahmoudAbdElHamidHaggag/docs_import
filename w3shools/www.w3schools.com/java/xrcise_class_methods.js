qobjects = [
  {
    draganddroptext: "<code>public class Main {<br>&nbsp;&nbsp;static void myMethod() {<br>&nbsp;&nbsp;&nbsp;&nbsp;System.out.println(\"Hello World!\");<br>&nbsp;&nbsp;}<br><br>&nbsp;&nbsp;public static void main(String[] args) {<br>&nbsp;&nbsp;&nbsp;&nbsp;______<br>&nbsp;&nbsp;}<br>}</code>",
    draganddropquestion: "Call the method inside <code>main</code>.",
    options: ["Main", "myMethod", "void", "class", "();", "[];"],
    correct: [1,4]
  },  
  {
    question: "What is the output of the following code?<br><code class='codeblock'>public class Main {<br>&nbsp;&nbsp;static void myMethod() {<br>&nbsp;&nbsp;&nbsp;&nbsp;System.out.println(&quot;Hello World!&quot;);<br>&nbsp;&nbsp;}<br><br>&nbsp;&nbsp;public static void main(String[] args) {<br>&nbsp;&nbsp;&nbsp;&nbsp;myMethod();<br>&nbsp;&nbsp;}<br>}</code>",
    options: [
      "Error", 
      "Hello World!",
      "myMethod()",
      "Main"
    ],
    correct: 1
  },
  {
    fillintheblanks: "exercise_classes4.htm"
  },
  {
    question: "True or False:<br>It is a good practice to create an object of a class and access it in another class.",
    options: [
      "True", 
      "False"
    ],
    correct: 0
  }
]