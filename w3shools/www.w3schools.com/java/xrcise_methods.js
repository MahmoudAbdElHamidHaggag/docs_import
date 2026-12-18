qobjects = [
  {
    draganddroptext: "<code>public static ___ myMethod() {<br>&nbsp;&nbsp;System.out.println(\"Hello World\");<br>}</code>",
    draganddropquestion: "Drag and drop the correct return type to declare a method that does not return a value.",
    options: ["int", "String", "void", "return"],
    correct: [2]
  },
  {
    draganddroptext: "<code>public class Main {<br>&nbsp;&nbsp;static void myMethod() {<br>&nbsp;&nbsp;&nbsp;&nbsp;System.out.println(\"Hello World\");<br>&nbsp;&nbsp;}<br><br>&nbsp;&nbsp;public static void main(String[] args) {<br>&nbsp;&nbsp;&nbsp;&nbsp;___<br>&nbsp;&nbsp;}<br>}</code>",
    draganddropquestion: "Drag and drop the correct statement to call the method inside <code>main</code>.",
    options: ["myMethod();", "call myMethod;", "method(myMethod);", "execute myMethod();"],
    correct: [0]
  },
  {
    question: "How can you call a method in Java?",
    options: [
      "By using arrays with semicolons.", 
      "By using a special variable called method, followed by a semicolon", 
      "By using the name of the method followed by two parantheses and a semicolon", 
      "By using the call keyword and the name of the method and a semicolon" 
    ],
    correct: 2
  },
  {
    fillintheblanks: "exercise_methods1.htm"
  },
  {
    fillintheblanks: "exercise_methods2.htm"
  },
  {
    question: "True or False:<br>In Java, a method must be declared within a class.",
    options: [
      "True", 
      "False",
    ],
    correct: 0
  }
]