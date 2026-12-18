qobjects = [
  {
    draganddroptext: "To pass a structure by reference in a function parameter, use the ___ symbol.",
    draganddropquestion: "Drag and drop the correct symbol.",
    options: ["%", "*", "@", "&", "::"],
    correct: [3]
  },
  {
    question: "What happens when a structure is passed by value to a function?",
    options: [
      "The original structure is modified",
      "A copy is passed, so the original is not changed",
      "Compilation error unless using <code class='w3-codespan'>const</code>"
    ],
    correct: 1
  },
  {
    question: "What is the output of the following?<br><code class='codeblock'>struct Car {<br>&nbsp;&nbsp;string brand;<br>&nbsp;&nbsp;int year;<br>};<br><br>void myFunction(Car c) {<br>&nbsp;&nbsp;cout &lt;&lt; \"Brand: \" &lt;&lt; c.brand &lt;&lt; \", Year: \" &lt;&lt; c.year &lt;&lt; \"\\n\";<br>}<br><br>int main() {<br>&nbsp;&nbsp;Car myCar = {\"Toyota\", 2020};<br>&nbsp;&nbsp;myFunction(myCar);<br>&nbsp;&nbsp;return 0;<br>}</code>",
    options: [
      "Brand: Toyota, Year: 2021",
      "Brand: Toyota, Year: 2020",
      "Brand: , Year: 0",
      "No output"
    ],
    correct: 1
  }
]
