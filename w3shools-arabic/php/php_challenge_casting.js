window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "casting",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Create a variable <code class='w3-codespan'>$x</code> with the float <strong>5.99</strong></li>" +
        "<li style='margin-top:8px'>Cast <code class='w3-codespan'>$x</code> to an integer with <code class='w3-codespan'>(int)</code> and print the result with <code class='w3-codespan'>var_dump()</code></li>" +
        "<li style='margin-top:8px'>Then cast the number <strong>0</strong> to a boolean with <code class='w3-codespan'>(bool)</code> and print it with <code class='w3-codespan'>var_dump()</code></li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The program should print two lines:<br><code class='w3-codespan'>int(5)</code><br><code class='w3-codespan'>bool(false)</code></p>",
      starter:
        "<?php\n" +
        "// Write your PHP code below\n" +
        "\n" +
        "?>\n",
      solution:
        "<?php\n" +
        "// Write your PHP code below\n" +
        "$x = 5.99;\n" +
        "var_dump((int) $x);\n" +
        "var_dump((bool) 0);\n" +
        "?>\n",
      expectedOutput: "int(5)\nbool(false)",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "floatVar",
          label: "Create a <strong>float</strong> variable",
          pattern: "^[^/#\\n]*\\$\\w+\\s*=\\s*5\\.990*\\b",
          flags: "im",
          linePattern: "\\$\\w+\\s*=\\s*5\\.99\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "castInt",
          label: "Cast with <strong>(int)</strong>",
          pattern: "^[^/#\\n]*\\(\\s*(int|integer)\\s*\\)\\s*\\(?\\s*\\$?\\w",
          flags: "im",
          linePattern: "\\(\\s*(int|integer)\\s*\\)",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "castBool",
          label: "Cast with <strong>(bool)</strong>",
          pattern: "^[^/#\\n]*\\(\\s*(bool|boolean)\\s*\\)\\s*\\(?\\s*[\\$\\w]",
          flags: "im",
          linePattern: "\\(\\s*(bool|boolean)\\s*\\)",
          lineFlags: "i"
        }
      ],
      commonMistakes: [
        { pattern: "^\\s*(//|#).*\\b(echo|print)\\b", flags: "im", msg: "Your code looks <strong>commented out</strong>. Remove the <code class='w3-codespan'>//</code> at the start of the line." }
      ]
    }
  ]
};
