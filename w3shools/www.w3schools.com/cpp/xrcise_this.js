qobjects = [
  {
    question: "What does this code print?<br><code class='codeblock notranslate'>class Car {<br>&nbsp;&nbsp;public:<br>&nbsp;&nbsp;&nbsp;&nbsp;string brand;<br>&nbsp;&nbsp;&nbsp;&nbsp;Car(string brand) {<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;this-&gt;brand = brand;<br>&nbsp;&nbsp;&nbsp;&nbsp;}<br>};<br><br>Car myCar(\"Ford\");<br>cout &lt;&lt; myCar.brand;</code>",
    options: [
      "Ford",
      "brand",
      "Nothing"
    ],
    correct: 0
  },
  {
    draganddroptext: "<code class='notranslate'>Car(string brand) {<br>&nbsp;&nbsp;___-&gt;brand = brand;<br>}</code>",
    draganddropquestion: "Drag and drop the keyword that points to the current object.",
    options: ["this", "self", "Car"],
    correct: [0]
  },
  {
    draganddroptext: "<code class='notranslate'>Car(string brand) {<br>&nbsp;&nbsp;this___brand = brand;<br>}</code>",
    draganddropquestion: "<code class='w3-codespan notranslate'>this</code> is a pointer. Drag and drop the operator that gets the attribute through the pointer.",
    options: ["-&gt;", ".", "::"],
    correct: [0]
  },
  {
    question: "This constructor should store the brand in the attribute, but the attribute stays empty. What is wrong?<br><code class='codeblock notranslate'>class Car {<br>&nbsp;&nbsp;public:<br>&nbsp;&nbsp;&nbsp;&nbsp;string brand;<br>&nbsp;&nbsp;&nbsp;&nbsp;Car(string brand) {<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;brand = brand;<br>&nbsp;&nbsp;&nbsp;&nbsp;}<br>};</code>",
    options: [
      "It should be <code class='w3-codespan notranslate'>this-&gt;brand = brand;</code>",
      "A constructor cannot change attributes",
      "Nothing is wrong"
    ],
    correct: 0
  },
  {
    question: "What does this code print?<br><code class='codeblock notranslate'>class Player {<br>&nbsp;&nbsp;public:<br>&nbsp;&nbsp;&nbsp;&nbsp;int score = 0;<br>&nbsp;&nbsp;&nbsp;&nbsp;void addScore(int score) {<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;this-&gt;score += score;<br>&nbsp;&nbsp;&nbsp;&nbsp;}<br>};<br><br>Player p1;<br>p1.addScore(10);<br>p1.addScore(5);<br>cout &lt;&lt; p1.score;</code>",
    options: [
      "15",
      "5",
      "10"
    ],
    correct: 0
  }
]
