qobjects = [
  {
    draganddroptext: "<code class='notranslate'>struct Owner {<br>&nbsp;&nbsp;char firstName[30];<br>};<br><br>struct Car {<br>&nbsp;&nbsp;char brand[30];<br>&nbsp;&nbsp;struct Owner owner;<br>};<br><br>struct Car car1 = {\"Toyota\", {\"John\"}};<br>printf(\"%s\", car1.___.firstName);</code>",
    draganddropquestion: "A car has an owner, and the owner has a first name. Drag and drop the missing part to print the first name of the owner.",
    options: ["brand", "owner", "firstName"],
    correct: [1]
  },
  {
    question: "What does this code print?<br><code class='codeblock notranslate'>struct Owner {<br>&nbsp;&nbsp;char firstName[30];<br>&nbsp;&nbsp;char lastName[30];<br>};<br>struct Car {<br>&nbsp;&nbsp;char brand[30];<br>&nbsp;&nbsp;int year;<br>&nbsp;&nbsp;struct Owner owner;<br>};<br><br>struct Car car1 = {\"Toyota\", 2010, {\"John\", \"Doe\"}};<br>printf(\"%s\", car1.owner.lastName);</code>",
    options: [
      "John",
      "Doe",
      "Toyota"
    ],
    correct: 1
  },
  {
    question: "This code should print the first name of the car owner. What is wrong?<br><code class='codeblock notranslate'>printf(\"%s\", car1.firstName);</code>",
    options: [
      "<code class='w3-codespan notranslate'>firstName</code> is inside <code class='w3-codespan notranslate'>owner</code>. Use <code class='w3-codespan notranslate'>car1.owner.firstName</code>",
      "Use <code class='w3-codespan notranslate'>car1.brand</code>",
      "Nothing is wrong"
    ],
    correct: 0
  },
  {
    draganddroptext: "<code class='notranslate'>struct Car {<br>&nbsp;&nbsp;char brand[30];<br>&nbsp;&nbsp;int year;<br>&nbsp;&nbsp;___ Owner owner;<br>};</code>",
    draganddropquestion: "Drag and drop the keyword that puts an <code class='w3-codespan notranslate'>Owner</code> structure inside the <code class='w3-codespan notranslate'>Car</code> structure.",
    options: ["int", "struct", "char"],
    correct: [1]
  },
  {
    question: "What does this code print?<br><code class='codeblock notranslate'>struct Car car1 = {\"Toyota\", 2010, {\"John\", \"Doe\"}};<br>strcpy(car1.owner.firstName, \"Anja\");<br>printf(\"%s %s\", car1.owner.firstName, car1.owner.lastName);</code>",
    options: [
      "John Doe",
      "Anja Doe",
      "Anja"
    ],
    correct: 1
  }
]
