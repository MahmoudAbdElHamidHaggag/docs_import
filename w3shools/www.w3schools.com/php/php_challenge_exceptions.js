window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "exceptions",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Write a function <code class='w3-codespan'>divide($x, $y)</code> that <strong>throws</strong> a new <code class='w3-codespan'>Exception</code> with the message <code class='w3-codespan'>Cannot divide by zero</code> when <code class='w3-codespan'>$y</code> is 0, and otherwise returns <code class='w3-codespan'>$x / $y</code></li>" +
        "<li style='margin-top:8px'>Call <code class='w3-codespan'>divide(10, 0)</code> inside a <strong>try</strong> block and <strong>catch</strong> the exception, printing its message with <code class='w3-codespan'>getMessage()</code></li>" +
        "<li style='margin-top:8px'>Add a <strong>finally</strong> block that prints <strong>Done</strong></li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The program should print:<br><code class='w3-codespan'>Cannot divide by zero</code><br><code class='w3-codespan'>Done</code></p>",
      starter:
        "<?php\n" +
        "// Write your PHP code below\n" +
        "\n" +
        "?>\n",
      solution:
        "<?php\n" +
        "// Write your PHP code below\n" +
        "function divide($x, $y) {\n" +
        "  if ($y == 0) {\n" +
        "    throw new Exception(\"Cannot divide by zero\");\n" +
        "  }\n" +
        "  return $x / $y;\n" +
        "}\n" +
        "try {\n" +
        "  echo divide(10, 0);\n" +
        "} catch (Exception $e) {\n" +
        "  echo $e->getMessage() . \"\\n\";\n" +
        "} finally {\n" +
        "  echo \"Done\\n\";\n" +
        "}\n" +
        "?>\n",
      expectedOutput: "Cannot divide by zero\nDone",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "throwNew",
          label: "<strong>throw</strong> a new Exception",
          pattern: "^[^/#\\n]*\\bthrow\\s+new\\s+[\\\\\\w]+\\s*\\(",
          flags: "im",
          linePattern: "\\bthrow\\s+new\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "tryCatch",
          label: "Use <strong>try</strong>, <strong>catch</strong> and <strong>getMessage()</strong>",
          pattern: "^[^/#\\n]*\\btry\\s*\\{[\\s\\S]*?\\}\\s*catch\\s*\\([\\s\\S]*?->\\s*getMessage\\s*\\(",
          flags: "im",
          linePattern: "\\b(try|catch)\\b|->\\s*getMessage\\s*\\(",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "finallyBlock",
          label: "Add a <strong>finally</strong> block",
          pattern: "^[^/#\\n]*\\}\\s*finally\\s*\\{",
          flags: "im",
          linePattern: "\\bfinally\\b",
          lineFlags: "i"
        }
      ],
      commonMistakes: [
        { pattern: "^\\s*(//|#).*\\b(echo|print)\\b", flags: "im", msg: "Your code looks <strong>commented out</strong>. Remove the <code class='w3-codespan'>//</code> at the start of the line." }
      ]
    }
  ]
};
