window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "datatypes",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Create <code class='w3-codespan'>$x</code> with the integer <strong>10</strong> and show it with <code class='w3-codespan'>var_dump()</code></li>" +
        "<li style='margin-top:8px'>Create <code class='w3-codespan'>$y</code> with the string <strong>\"Hello\"</strong> and show it with <code class='w3-codespan'>var_dump()</code></li>" +
        "<li style='margin-top:8px'>Create <code class='w3-codespan'>$z</code> with the boolean <strong>true</strong> and show it with <code class='w3-codespan'>var_dump()</code></li>" +
        "</ol>" +
        "<p style='margin-top:8px'><code class='w3-codespan'>var_dump()</code> prints the data type and the value, so the program should print:<br><code class='w3-codespan'>int(10)</code><br><code class='w3-codespan'>string(5) \"Hello\"</code><br><code class='w3-codespan'>bool(true)</code></p>",
      starter:
        "<?php\n" +
        "// Write your PHP code below\n" +
        "\n" +
        "?>\n",
      solution:
        "<?php\n" +
        "// Write your PHP code below\n" +
        "$x = 10;\n" +
        "var_dump($x);\n" +
        "$y = \"Hello\";\n" +
        "var_dump($y);\n" +
        "$z = true;\n" +
        "var_dump($z);\n" +
        "?>\n",
      expectedOutput: "int(10)\nstring(5) \"Hello\"\nbool(true)",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "intX",
          label: "Create <strong>$x</strong> = 10 and <strong>var_dump($x)</strong>",
          pattern: "^[^/#\\n]*\\$x\\s*=[^;\\n]*(\\b10\\b|\\b0x[0-9a-f]{1,2}\\b|\\b1_0\\b|\\b0b1010\\b)[^;\\n]*;[\\s\\S]*\\bvar_dump\\s*\\([^;]*\\$x\\b",
          flags: "im",
          linePattern: "\\$x\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "strY",
          label: "Create <strong>$y</strong> = \"Hello\" and <strong>var_dump($y)</strong>",
          pattern: "^[^/#\\n]*\\$y\\s*=[^;\\n]*(['\"]|<<<)[^;\\n]*;?[\\s\\S]*\\bvar_dump\\s*\\([^;]*\\$y\\b",
          flags: "im",
          linePattern: "\\$y\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "boolZ",
          label: "Create <strong>$z</strong> = true and <strong>var_dump($z)</strong>",
          pattern: "^[^/#\\n]*\\$z\\s*=\\s*(true|!\\s*false|\\(\\s*bool(ean)?\\s*\\)|1\\s*==\\s*1)[^;\\n]*;[\\s\\S]*\\bvar_dump\\s*\\([^;]*\\$z\\b",
          flags: "im",
          linePattern: "\\$z\\b",
          lineFlags: "i"
        }
      ],
      commonMistakes: [
        { pattern: "^\\s*(//|#).*\\b(echo|print)\\b", flags: "im", msg: "Your code looks <strong>commented out</strong>. Remove the <code class='w3-codespan'>//</code> at the start of the line." }
      ]
    }
  ]
};
