qobjects = [
  {
    draganddroptext: "<code>public class Main {<br>&nbsp;&nbsp;public static void main(String[] args) {<br>&nbsp;&nbsp;&nbsp;&nbsp;int x = 10;<br>&nbsp;&nbsp;&nbsp;&nbsp;{<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;int y = 20;<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;System.out.println(x + y); // OK<br>&nbsp;&nbsp;&nbsp;&nbsp;}<br>&nbsp;&nbsp;&nbsp;&nbsp;System.out.println(___); // Error if you try this<br>&nbsp;&nbsp;}<br>}</code>",
    draganddropquestion: "Drag and drop the variable that is <b>OUT OF SCOPE</b> outside the inner block.",
    options: ["x", "y"],
    correct: [1]
  },
  {
    question: "Will this example work?<br><code class='codeblock'>public class Main {<br>&nbsp;&nbsp;public static void main(String[] args) {<br>&nbsp;&nbsp;&nbsp;&nbsp;System.out.println(x);<br>&nbsp;&nbsp;&nbsp;&nbsp;int x = 100;<br>&nbsp;&nbsp;}<br>}</code>",
    options: [
      "Yes", 
      "No" 
    ],
    correct: 1
  },
  {
    question: "Will this example work?<br><code class='codeblock'>public class Main {<br>&nbsp;&nbsp;public static void main(String[] args) {<br>&nbsp;&nbsp;&nbsp;&nbsp;int x = 100;<br>&nbsp;&nbsp;&nbsp;&nbsp;System.out.println(x);<br>&nbsp;&nbsp;}<br>}</code>",
    options: [
      "Yes", 
      "No" 
    ],
    correct: 0
  },
  {
    question: "Finish the sentence:<br>A block of code refers to all of the code between...",
    options: [
      "Curly braces {}", 
      "Square brackets []",
      "Parantheses ()",
      "Questions marks ??"
    ],
    correct: 0
  }
]
