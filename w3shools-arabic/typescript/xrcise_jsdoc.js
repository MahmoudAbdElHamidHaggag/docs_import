qobjects = [
  {
    draganddroptext: "<code>/**<br> * A function that greets a person<br> * @param {string} name - The person's name<br> * <code>___</code> {string} The greeting message<br> */<br>function greet(name) {<br>  return `Hello, ${name}!`;<br>}</code>",
    draganddropquestion: "Drag and drop the correct JSDoc annotation for the return type.",
    options: ["<code>@param</code>", "<code>@return</code>", "<code>@argument</code>", "<code>@returns</code>"],
    correct: [3]
  },
  {
    fillintheblanks: "exercise_jsdoc1.htm"
  },
  {
    question: "Which TypeScript compiler option enables type checking in JavaScript files with JSDoc comments?",
    options: [
      "checkJs",
      "allowJs",
      "jsDoc",
      "enableJsDoc"
    ],
    correct: 0
  },
  {
    draganddroptext: "<code>/**<br> * <code>___</code> {Object} User<br> */</code>",
    draganddropquestion: "Drag and drop the correct JSDoc annotation for defining a type alias.",
    options: ["<code>@typedef</code>", "<code>@type</code>", "<code>@interface</code>", "<code>@property</code>"],
    correct: [0]
  }
];
