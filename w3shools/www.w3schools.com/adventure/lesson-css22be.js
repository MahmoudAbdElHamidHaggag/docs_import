window.questLesson = {
  language: "css",
  title: "What is CSS",
  steps: [
    {
      type: "learn",
      speech:
        "<p>CSS stands for Cascading Style Sheets.</p>" +
        "<p>CSS is a language for styling web pages.</p>" +
        "<p>HTML defines the content. CSS makes it look good.</p>"
    },
    {
      type: "choice",
      speech: "<p>What does CSS stand for?</p>",
      options: ["Computer Style Sheets", "Cascading Style Sheets", "Creative Style System", "Cascading Simple Sheets"],
      correct: 1,
      whyCorrect: "CSS stands for Cascading Style Sheets. It is the language that styles web pages.",
      whyWrong: "The three letters in CSS stand for Cascading Style Sheets. The other answers mix in words that are not part of the name."
    },
    {
      type: "choice",
      speech: "<p>What is CSS used for?</p>",
      options: ["Styling web pages", "Creating databases", "Writing server code", "Sending emails"],
      correct: 0,
      whyCorrect: "CSS is used to style web pages, like colors, fonts, sizes and spacing.",
      whyWrong: "Databases, server code and emails are handled by other languages and tools. CSS is used to style web pages."
    },
    {
      type: "learn",
      speech:
        "<p>With CSS, you can change <b>colors</b>, <b>fonts</b>, <b>sizes</b>, <b>spacing</b>, and more.</p>" +
        "<p>You can even create layouts and animations!</p>" +
        "<p>Every website uses CSS for design!</p>"
    },
    {
      type: "fill",
      code: false,
      speech: "<p>Complete the sentence:</p>",
      text: "CSS = Cascading [blank] Sheets.",
      tiles: ["Style", "Simple", "Server", "Script"],
      answer: ["Style"],
      whyCorrect: "The middle S stands for Style: Cascading Style Sheets.",
      whyWrong: "CSS is about how a page looks, so the middle word is Style: Cascading Style Sheets."
    },
    {
      type: "learn",
      speech:
        "<p>With CSS you write rules for HTML elements.</p>" +
        "<p>A CSS rule says: \"Find this element and style it like this.\"</p>" +
        "<p>For example, you can make all paragraphs red.</p>" +
        "<p>Tap RESULT in the view below to see the result!</p>",
      toggle: true,
      code: "<style>\np { color: red; }\n</style>\n\n<p>This text is red.</p>"
    },
    {
      type: "learn",
      speech:
        "<p>Without CSS, a web page is just plain text and images.</p>" +
        "<p>CSS transforms it into something beautiful and organized.</p>" +
        "<p>Tap CODE in the view below to see the code!</p>",
      toggle: "result",
      code: "<style>\nbody {\n  background: lightblue;\n}\nh1 {\n  color: white;\n}\n</style>\n\n<h1>Hello CSS!</h1>\n<p>This page has style.</p>"
    },
    {
      type: "output",
      speech: "<p>What color will the <code>Hello World</code> text be?</p>",
      speechCode: "p { color: red; }",
      options: [
        "<p style=\"color:blue;\">Hello World</p>",
        "<p>Hello World</p>",
        "<p style=\"color:green;\">Hello World</p>",
        "<p style=\"color:red;\">Hello World</p>"
      ],
      correct: 3,
      whyCorrect: "The rule `p { color: red; }` makes the text in every `<p>` element red.",
      whyWrong: "The rule selects all `<p>` elements and sets `color: red;`, so the text is red. Without the rule, the text would be black."
    }
  ]
};
