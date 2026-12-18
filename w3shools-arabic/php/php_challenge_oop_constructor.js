window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "oop_constructor",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Create a class named <code class='w3-codespan'>Fruit</code> with the public properties <code class='w3-codespan'>$name</code> and <code class='w3-codespan'>$color</code></li>" +
        "<li style='margin-top:8px'>Add a <code class='w3-codespan'>__construct()</code> method that takes <code class='w3-codespan'>$name</code> and <code class='w3-codespan'>$color</code> and stores them in the properties</li>" +
        "<li style='margin-top:8px'>Create <code class='w3-codespan'>$apple</code> with <code class='w3-codespan'>new Fruit(\"Apple\", \"Red\")</code> and print its name and color as shown</li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The program should print:<br><code class='w3-codespan'>Apple is Red</code></p>",
      starter:
        "<?php\n" +
        "// Write your PHP code below\n" +
        "\n" +
        "?>\n",
      solution:
        "<?php\n" +
        "// Write your PHP code below\n" +
        "class Fruit {\n" +
        "  public $name;\n" +
        "  public $color;\n" +
        "  function __construct($name, $color) {\n" +
        "    $this->name = $name;\n" +
        "    $this->color = $color;\n" +
        "  }\n" +
        "}\n" +
        "$apple = new Fruit(\"Apple\", \"Red\");\n" +
        "echo $apple->name . \" is \" . $apple->color . \"\\n\";\n" +
        "?>\n",
      expectedOutput: "Apple is Red",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "fruitClass",
          label: "Create the <strong>Fruit</strong> class",
          pattern: "^[^/#\\n]*\\bclass\\s+Fruit\\b",
          flags: "im",
          linePattern: "\\bclass\\s+Fruit\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "constructMethod",
          label: "Add a <strong>__construct()</strong> method with two parameters",
          pattern: "^[^/#\\n]*\\bfunction\\s+__construct\\s*\\([^)]*\\$\\w+[^)]*,[^)]*\\$\\w+",
          flags: "im",
          linePattern: "\\bfunction\\s+__construct\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "newWithArgs",
          label: "Create the object with <strong>new Fruit(...)</strong> and values",
          pattern: "^[^/#\\n]*\\bnew\\s+Fruit\\s*\\(\\s*[^)\\s]",
          flags: "im",
          linePattern: "\\bnew\\s+Fruit\\b",
          lineFlags: "i"
        }
      ],
      commonMistakes: [
        { pattern: "^\\s*(//|#).*\\b(echo|print)\\b", flags: "im", msg: "Your code looks <strong>commented out</strong>. Remove the <code class='w3-codespan'>//</code> at the start of the line." }
      ]
    }
  ]
};
