qobjects = [
  {
    question: "What is multiple inheritance in C++?",
    options: [
      "A class that inherits from a single base class",
      "A class that inherits from more than one base class",
      "A method for accessing private data",
      "A way to encapsulate data in classes"
    ],
    correct: 1
  },
  {
    question: "How do you specify multiple inheritance in C++?",
    options: [
      "Using a comma-separated list of base classes",
      "Using the '&' symbol",
      "Using a semicolon-separated list of base classes",
      "By declaring each base class in a separate line"
    ],
    correct: 0
  },
  {
    question: "True or False:<br>In multiple inheritance, a derived class can inherit methods from more than one base class.",
    options: [
      "True",
      "False"
    ],
    correct: 0
  },
  {
    question: "In the following code, what will the line <code>myPhone.call();</code> output?<br><code class='codeblock'>class Camera {<br>&nbsp;&nbsp;public:<br>&nbsp;&nbsp;&nbsp;&nbsp;void takePhoto() { cout &lt;&lt; \"Taking a photo\"; }<br>};<br><br>class Phone {<br>&nbsp;&nbsp;public:<br>&nbsp;&nbsp;&nbsp;&nbsp;void call() { cout &lt;&lt; \"Calling...\"; }<br>};<br><br>class Smartphone : public Camera, public Phone {};<br><br>int main() {<br>&nbsp;&nbsp;Smartphone myPhone;<br>&nbsp;&nbsp;myPhone.call();<br>&nbsp;&nbsp;return 0;<br>}</code>",
    options: [
      "Calling...",
      "No output",
      "Error: call() not accessible",
      "Taking a photo"
    ],
    correct: 0
  }
]
