qobjects = [
  {
    question: "<code class='w3-codespan notranslate'>animalSound()</code> is not virtual. What does this code print?<br><code class='codeblock notranslate'>class Animal {<br>&nbsp;&nbsp;public:<br>&nbsp;&nbsp;&nbsp;&nbsp;void animalSound() { cout &lt;&lt; \"The animal makes a sound\"; }<br>};<br>class Dog : public Animal {<br>&nbsp;&nbsp;public:<br>&nbsp;&nbsp;&nbsp;&nbsp;void animalSound() { cout &lt;&lt; \"The dog says: bow wow\"; }<br>};<br><br>Dog myDog;<br>Animal* a = &amp;myDog;<br>a-&gt;animalSound();</code>",
    options: [
      "The animal makes a sound",
      "The dog says: bow wow",
      "Nothing"
    ],
    correct: 0
  },
  {
    question: "Now <code class='w3-codespan notranslate'>animalSound()</code> is virtual. What does this code print?<br><code class='codeblock notranslate'>class Animal {<br>&nbsp;&nbsp;public:<br>&nbsp;&nbsp;&nbsp;&nbsp;virtual void animalSound() { cout &lt;&lt; \"The animal makes a sound\"; }<br>};<br>class Dog : public Animal {<br>&nbsp;&nbsp;public:<br>&nbsp;&nbsp;&nbsp;&nbsp;void animalSound() override { cout &lt;&lt; \"The dog says: bow wow\"; }<br>};<br><br>Dog myDog;<br>Animal* a = &amp;myDog;<br>a-&gt;animalSound();</code>",
    options: [
      "The animal makes a sound",
      "The dog says: bow wow",
      "Both messages"
    ],
    correct: 1
  },
  {
    draganddroptext: "<code class='notranslate'>class Animal {<br>&nbsp;&nbsp;public:<br>&nbsp;&nbsp;&nbsp;&nbsp;___ void animalSound() { cout &lt;&lt; \"The animal makes a sound\"; }<br>};</code>",
    draganddropquestion: "Drag and drop the keyword that lets a child class, like <code class='w3-codespan notranslate'>Dog</code>, replace <code class='w3-codespan notranslate'>animalSound()</code>, even when it is called through an <code class='w3-codespan notranslate'>Animal</code> pointer.",
    options: ["virtual", "override", "public"],
    correct: [0]
  },
  {
    draganddroptext: "<code class='notranslate'>class Dog : public Animal {<br>&nbsp;&nbsp;public:<br>&nbsp;&nbsp;&nbsp;&nbsp;void animalSound() ___ { cout &lt;&lt; \"The dog says: bow wow\"; }<br>};</code>",
    draganddropquestion: "Drag and drop the keyword that shows that <code class='w3-codespan notranslate'>Dog</code>'s <code class='w3-codespan notranslate'>animalSound()</code> replaces the version in <code class='w3-codespan notranslate'>Animal</code>.",
    options: ["override", "virtual", "public"],
    correct: [0]
  },
  {
    draganddroptext: "<code class='notranslate'>Dog myDog;<br>Animal* a = &amp;myDog;<br>a___animalSound();</code>",
    draganddropquestion: "<code class='w3-codespan notranslate'>a</code> is a pointer. Drag and drop the operator that calls <code class='w3-codespan notranslate'>animalSound()</code> through the pointer.",
    options: ["-&gt;", ".", "::"],
    correct: [0]
  }
]
