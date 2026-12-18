qobjects = [
  {
    question: "What does this code print?<br><code class='codeblock notranslate'>class Car {<br>&nbsp;&nbsp;public:<br>&nbsp;&nbsp;&nbsp;&nbsp;Car() { cout &lt;&lt; \"Car created\\n\"; }<br>&nbsp;&nbsp;&nbsp;&nbsp;~Car() { cout &lt;&lt; \"Car destroyed\\n\"; }<br>};<br><br>int main() {<br>&nbsp;&nbsp;Car myCar;<br>&nbsp;&nbsp;cout &lt;&lt; \"Driving\\n\";<br>&nbsp;&nbsp;return 0;<br>}</code>",
    options: [
      "Car created<br>Driving<br>Car destroyed",
      "Car created<br>Car destroyed<br>Driving",
      "Driving<br>Car created<br>Car destroyed"
    ],
    correct: 0
  },
  {
    draganddroptext: "<code class='notranslate'>class Car {<br>&nbsp;&nbsp;public:<br>&nbsp;&nbsp;&nbsp;&nbsp;___Car() {<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;cout &lt;&lt; \"Car destroyed\";<br>&nbsp;&nbsp;&nbsp;&nbsp;}<br>};</code>",
    draganddropquestion: "Drag and drop the symbol that makes this method a destructor.",
    options: ["~", "!", "-"],
    correct: [0]
  },
  {
    question: "This destructor gives an error. What is wrong?<br><code class='codeblock notranslate'>class Car {<br>&nbsp;&nbsp;public:<br>&nbsp;&nbsp;&nbsp;&nbsp;~Car(int speed) {<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;cout &lt;&lt; \"Car destroyed\";<br>&nbsp;&nbsp;&nbsp;&nbsp;}<br>};</code>",
    options: [
      "A destructor cannot have parameters",
      "A destructor must have the return type <code class='w3-codespan notranslate'>void</code>",
      "Nothing is wrong"
    ],
    correct: 0
  },
  {
    question: "When is <code class='w3-codespan notranslate'>myCar</code> destroyed?<br><code class='codeblock notranslate'>void drive() {<br>&nbsp;&nbsp;Car myCar;<br>&nbsp;&nbsp;cout &lt;&lt; \"Driving\\n\";<br>}</code>",
    options: [
      "When <code class='w3-codespan notranslate'>drive()</code> ends",
      "When the program starts",
      "Never, you must call the destructor yourself"
    ],
    correct: 0
  },
  {
    question: "This class gets memory with <code class='w3-codespan notranslate'>new</code>. Where is the best place to free it?<br><code class='codeblock notranslate'>class Hotel {<br>&nbsp;&nbsp;public:<br>&nbsp;&nbsp;&nbsp;&nbsp;string* guests;<br>&nbsp;&nbsp;&nbsp;&nbsp;Hotel(int rooms) {<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;guests = new string[rooms];<br>&nbsp;&nbsp;&nbsp;&nbsp;}<br>};</code>",
    options: [
      "In the destructor, with <code class='w3-codespan notranslate'>delete[] guests;</code>",
      "In <code class='w3-codespan notranslate'>main()</code>, before every <code class='w3-codespan notranslate'>return</code>",
      "Nowhere, memory from <code class='w3-codespan notranslate'>new</code> is freed automatically"
    ],
    correct: 0
  }
]
