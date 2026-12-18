window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "functions",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Create a function named <code class='w3-codespan'>greet</code> with one parameter <code class='w3-codespan'>$name</code> that prints <strong>Hello</strong>, a space and the name, followed by a new line (<code class='w3-codespan'>\\n</code>)</li>" +
        "<li style='margin-top:8px'>Call the function twice: once with <strong>\"Anna\"</strong> and then with <strong>\"Ben\"</strong></li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The program should print two lines:<br><code class='w3-codespan'>Hello Anna</code><br><code class='w3-codespan'>Hello Ben</code></p>",
      starter:
        "<?php\n" +
        "// Write your PHP code below\n" +
        "\n" +
        "?>\n",
      solution:
        "<?php\n" +
        "// Write your PHP code below\n" +
        "function greet($name) {\n" +
        "  echo \"Hello $name\\n\";\n" +
        "}\n" +
        "greet(\"Anna\");\n" +
        "greet(\"Ben\");\n" +
        "?>\n",
      expectedOutput: "Hello Anna\nHello Ben",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "defineFunction",
          label: "Create a <strong>function</strong> named greet with a parameter",
          pattern: "^[^/#\\n]*\\bfunction\\s+greet\\s*\\(\\s*([\\w?|\\\\]+\\s+)?&?\\$\\w+",
          flags: "im",
          linePattern: "\\bfunction\\s+greet\\s*\\(",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "callTwice",
          label: "<strong>Call</strong> the function twice",
          pattern: "^[^/#\\n]*(?:(?<!function\\s+)\\bgreet\\s*\\([^)]*\\)[\\s\\S]*(?<!function\\s+)\\bgreet\\s*\\([^)]*\\)|\\b(?:foreach|for|while)\\s*\\([\\s\\S]*(?<!function\\s+)\\bgreet\\s*\\(|\\barray_map\\s*\\(\\s*[\"']greet[\"'])",
          flags: "im"
        }
      ],
      commonMistakes: [
        { pattern: "^\\s*(//|#).*\\b(echo|print)\\b", flags: "im", msg: "Your code looks <strong>commented out</strong>. Remove the <code class='w3-codespan'>//</code> at the start of the line." }
      ]
    }
  ]
};
