window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "oop_classes_objects",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Create a class named <code class='w3-codespan'>Car</code> with a public property <code class='w3-codespan'>$brand</code></li>" +
        "<li style='margin-top:8px'>Create two objects from it with <code class='w3-codespan'>new</code>, and set their brand to <strong>Volvo</strong> and <strong>BMW</strong></li>" +
        "<li style='margin-top:8px'>Print the brand of each object, one per line</li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The program should print:<br><code class='w3-codespan'>Volvo</code><br><code class='w3-codespan'>BMW</code></p>",
      starter:
        "<?php\n" +
        "// Write your PHP code below\n" +
        "\n" +
        "?>\n",
      solution:
        "<?php\n" +
        "// Write your PHP code below\n" +
        "class Car {\n" +
        "  public $brand;\n" +
        "}\n" +
        "$a = new Car();\n" +
        "$a->brand = \"Volvo\";\n" +
        "$b = new Car();\n" +
        "$b->brand = \"BMW\";\n" +
        "echo $a->brand . \"\\n\";\n" +
        "echo $b->brand . \"\\n\";\n" +
        "?>\n",
      expectedOutput: "Volvo\nBMW",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "carClass",
          label: "Create the <strong>Car</strong> class with a <strong>$brand</strong> property",
          pattern: "^[^/#\\n]*\\bclass\\s+Car\\b[\\s\\S]*?\\b(public|var)\\s+(\\??\\w+\\s+)?\\$brand\\b",
          flags: "im",
          linePattern: "\\bclass\\s+Car\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "newObjects",
          label: "Create two objects with <strong>new</strong>",
          pattern: "^[^/#\\n]*\\bnew\\s+Car\\b[\\s\\S]*?\\bnew\\s+Car\\b",
          flags: "im",
          linePattern: "\\bnew\\s+Car\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "printBrand",
          label: "Print the <strong>brand</strong> of each object",
          pattern: "^[^/#\\n]*\\b(echo|print|printf)\\b[^;]*->\\s*brand\\b",
          flags: "im",
          linePattern: "->\\s*brand\\b",
          lineFlags: "i"
        }
      ],
      commonMistakes: [
        { pattern: "^\\s*(//|#).*\\b(echo|print)\\b", flags: "im", msg: "Your code looks <strong>commented out</strong>. Remove the <code class='w3-codespan'>//</code> at the start of the line." }
      ]
    }
  ]
};
