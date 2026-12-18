window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "arrays_indexed",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Create an array named <code class='w3-codespan'>$fruits</code> with the items <strong>Apple</strong>, <strong>Banana</strong> and <strong>Cherry</strong></li>" +
        "<li style='margin-top:8px'>Change the second item to <strong>Mango</strong> (use its index number)</li>" +
        "<li style='margin-top:8px'>Use a <code class='w3-codespan'>foreach</code> loop to print every item, each on its own line (<code class='w3-codespan'>\\n</code>)</li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The program should print three lines:<br><code class='w3-codespan'>Apple</code><br><code class='w3-codespan'>Mango</code><br><code class='w3-codespan'>Cherry</code></p>",
      starter:
        "<?php\n" +
        "// Write your PHP code below\n" +
        "\n" +
        "?>\n",
      solution:
        "<?php\n" +
        "// Write your PHP code below\n" +
        "$fruits = array(\"Apple\", \"Banana\", \"Cherry\");\n" +
        "$fruits[1] = \"Mango\";\n" +
        "foreach ($fruits as $x) {\n" +
        "  echo \"$x\\n\";\n" +
        "}\n" +
        "?>\n",
      expectedOutput: "Apple\nMango\nCherry",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "createArray",
          label: "Create an <strong>array</strong>",
          pattern: "^[^/#\\n]*\\$\\w+\\s*=\\s*(array\\s*\\(|\\[)",
          flags: "im",
          linePattern: "\\$\\w+\\s*=\\s*(array\\s*\\(|\\[)",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "changeItem",
          label: "Change the item with <strong>index 1</strong>",
          pattern: "^[^/#\\n]*\\$\\w+\\s*\\[\\s*(?:[\"']?1[\"']?|\\$\\w+)\\s*\\]\\s*=[^=]",
          flags: "im",
          linePattern: "\\[\\s*[\"']?1[\"']?\\s*\\]\\s*=[^=]",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "foreachLoop",
          label: "Use a <strong>foreach</strong> loop",
          pattern: "^[^/#\\n]*\\bforeach\\s*\\(",
          flags: "im",
          linePattern: "\\bforeach\\s*\\(",
          lineFlags: "i"
        }
      ],
      commonMistakes: [
        { pattern: "^\\s*(//|#).*\\b(echo|print)\\b", flags: "im", msg: "Your code looks <strong>commented out</strong>. Remove the <code class='w3-codespan'>//</code> at the start of the line." }
      ]
    }
  ]
};
