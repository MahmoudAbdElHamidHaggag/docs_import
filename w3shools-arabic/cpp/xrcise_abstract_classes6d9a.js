qobjects = [
  {
    draganddroptext: "<code class='notranslate'>class Animal {<br>&nbsp;&nbsp;public:<br>&nbsp;&nbsp;&nbsp;&nbsp;virtual void animalSound() ___;<br>};</code>",
    draganddropquestion: "Drag and drop the code that makes <code class='w3-codespan notranslate'>animalSound()</code> a pure virtual function.",
    options: ["= 0", "= null", "{}"],
    correct: [0]
  },
  {
    question: "<code class='w3-codespan notranslate'>Animal</code> is an abstract class, and <code class='w3-codespan notranslate'>Pig</code> inherits from it. Which line gives an error?<br><code class='codeblock notranslate'>Animal myAnimal;&nbsp;&nbsp;// Line 1<br>Pig myPig;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;// Line 2</code>",
    options: [
      "Line 1",
      "Line 2",
      "Both lines"
    ],
    correct: 0
  },
  {
    question: "What does this code print?<br><code class='codeblock notranslate'>class Animal {<br>&nbsp;&nbsp;public:<br>&nbsp;&nbsp;&nbsp;&nbsp;virtual void animalSound() = 0;<br>};<br>class Pig : public Animal {<br>&nbsp;&nbsp;public:<br>&nbsp;&nbsp;&nbsp;&nbsp;void animalSound() override { cout &lt;&lt; \"wee wee \"; }<br>};<br>class Dog : public Animal {<br>&nbsp;&nbsp;public:<br>&nbsp;&nbsp;&nbsp;&nbsp;void animalSound() override { cout &lt;&lt; \"bow wow \"; }<br>};<br><br>Pig myPig;<br>Dog myDog;<br>Animal* animals[2] = {&amp;myPig, &amp;myDog};<br>for (Animal* a : animals) {<br>&nbsp;&nbsp;a-&gt;animalSound();<br>}</code>",
    options: [
      "wee wee bow wow",
      "bow wow wee wee",
      "An error, because <code class='w3-codespan notranslate'>Animal</code> is abstract"
    ],
    correct: 0
  },
  {
    question: "Why does <code class='w3-codespan notranslate'>Dog myDog;</code> give an error?<br><code class='codeblock notranslate'>class Animal {<br>&nbsp;&nbsp;public:<br>&nbsp;&nbsp;&nbsp;&nbsp;virtual void animalSound() = 0;<br>};<br>class Dog : public Animal {<br>&nbsp;&nbsp;public:<br>&nbsp;&nbsp;&nbsp;&nbsp;void bark() { cout &lt;&lt; \"bow wow\"; }<br>};<br><br>Dog myDog;</code>",
    options: [
      "<code class='w3-codespan notranslate'>Dog</code> does not define <code class='w3-codespan notranslate'>animalSound()</code>, so <code class='w3-codespan notranslate'>Dog</code> is also abstract",
      "<code class='w3-codespan notranslate'>Dog</code> cannot have a method called <code class='w3-codespan notranslate'>bark()</code>",
      "You cannot create objects of derived classes"
    ],
    correct: 0
  }
]
