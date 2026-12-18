qobjects = [
  {
    draganddroptext: "<code>div {<br>&nbsp;&nbsp;___: ___;<br>&nbsp;&nbsp;height: 100px;<br>}</code>",
    draganddropquestion: "Set the maximum width of the <code class='w3-codespan'>div</code> to 500px.",
    options: ["width", "max-width", "height", "min-width", "500px"],
    correct: [1, 4]
  },
  {
    question: "What happens if both <code class='w3-codespan'>width</code> and <code class='w3-codespan'>max-width</code> are set and the <code class='w3-codespan'>width</code> exceeds the <code class='w3-codespan'>max-width</code>?",
    options: [
      "The width property takes precedence.",
      "The max-width property takes precedence.",
      "The element will not be displayed.",
      "The browser throws an error."
    ],
    correct: 1
  },
  {
    draganddroptext: "<code>div {<br>&nbsp;&nbsp;max-width: ___;<br>&nbsp;&nbsp;height: ___;<br>}</code>",
    draganddropquestion: "Drag and drop the correct values to set a maximum width of 600px and height of 150px.",
    options: ["600px", "400px", "150px", "100px"],
    correct: [0, 2]
  }
]
