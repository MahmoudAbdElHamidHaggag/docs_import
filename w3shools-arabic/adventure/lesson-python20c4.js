window.questLesson = {
  language: "python",
  title: "Variables",
  steps: [
    {
      type: "learn",
      speech:
        "<p>A variable stores a value.</p>" +
        "<p>You create one with the <code>=</code> sign.</p>" +
        "<p>Write <code>x = 5</code> to store the number 5 in a variable called <code>x</code>.</p>" +
        "<p>Click the RESULT button below to see what is printed.</p>",
      toggle: true,
      code: "x = 5\nprint(x)",
      output: "5"
    },
    {
      type: "learn",
      speech:
        "<p>You can store text too:</p>" +
        "<p><code>name = \"Emil\"</code>.</p>" +
        "<p>Python figures out the type automatically. You do not need to declare the data types.</p>",
      toggle: true,
      code: "x = \"Emil\"\nprint(x)",
      output: "Emil"
    },
    {
      type: "choice",
      speech: "<p>What does a variable do?</p>",
      options: ["Creates a comment", "Prints text on screen", "Deletes data", "Stores a value for later use"],
      correct: 3,
      whyCorrect: "A variable stores a value so you can use it later in your code.",
      whyWrong:
        "Creating a comment, printing text, and deleting data are done differently in Python. A variable's job is to store a value for later use."
    },
    {
      type: "learn",
      speech:
        "<p>You can change the value of a variable anytime.</p>" +
        "<p>First <code>x = \"Emil\"</code> then we change it to <code>x = \"Linus\"</code> and it now holds \"Linus\".</p>",
      toggle: true,
      code: "x = \"Emil\"\nprint(x)\nx = \"Linus\"\nprint(x)",
      output: "Emil\nLinus"
    },
    {
      type: "fill",
      code: false,
      speech: "<p>Store the number 5 in a variable called x:</p>",
      text: "x [blank] 5",
      tiles: ["=", "==", ":", "-"],
      answer: ["="],
      whyCorrect: "The `=` operator assigns the value `5` to the variable `x`.",
      whyWrong:
        "`==` compares two values instead of assigning one, and `:` and `-` are not assignment operators. To store a value in a variable, use `=`."
    },
    {
      type: "output",
      speech: "<p>What does this code print?</p>",
      speechCode: "color = \"red\"\nprint(color)",
      options: ["\"red\"", "color", "red", "\u26A0 Error"],
      correct: 2,
      whyCorrect: "`print(color)` outputs the value stored in the variable, which is `red`, without quotes.",
      whyWrong:
        "Python prints the value of the variable, not its name or the quotes used to create it, so `color` and `\"red\"` are wrong. There is no error either \u2014 the output is `red`."
    },
    {
      type: "error",
      speech: "<p>One of the lines below has an error. Tap the line that is wrong.</p>",
      lines: ["name = \"Emil\"", "age is 22", "print(name)", "print(age)"],
      correct: 1,
      whyCorrect: "Use `=` to assign a value to a variable, like `age = 22`.",
      whyWrong: "The line uses `is` instead of `=`. To assign a value to a variable, use `age = 22`."
    }
  ]
};
