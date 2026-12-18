window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "numbers",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Create <code class='w3-codespan'>$a</code> with the integer <strong>5</strong> and <code class='w3-codespan'>$b</code> with the float <strong>5.34</strong></li>" +
        "<li style='margin-top:8px'>Use <code class='w3-codespan'>var_dump()</code> with <code class='w3-codespan'>is_int()</code> to check if <code class='w3-codespan'>$a</code> is an integer</li>" +
        "<li style='margin-top:8px'>Then print the integer value of <code class='w3-codespan'>$b</code> with <code class='w3-codespan'>intval()</code> (use <code class='w3-codespan'>echo</code>)</li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The program should print two lines:<br><code class='w3-codespan'>bool(true)</code><br><code class='w3-codespan'>5</code></p>",
      starter:
        "<?php\n" +
        "// Write your PHP code below\n" +
        "\n" +
        "?>\n",
      solution:
        "<?php\n" +
        "// Write your PHP code below\n" +
        "$a = 5;\n" +
        "$b = 5.34;\n" +
        "var_dump(is_int($a));\n" +
        "echo intval($b);\n" +
        "?>\n",
      expectedOutput: "bool(true)\n5",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "numVars",
          label: "Create <strong>two number variables</strong>",
          pattern: "^[^/#\\n]*\\$\\w+\\s*=\\s*-?\\d[^;]*;[\\s\\S]*\\$\\w+\\s*=\\s*-?\\d",
          flags: "im",
          linePattern: "\\$\\w+\\s*=\\s*-?\\d",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "isInt",
          label: "Use <strong>is_int()</strong> with var_dump()",
          pattern: "^[^/#\\n]*\\bis_int\\s*\\([\\s\\S]*\\bvar_dump\\s*\\(|^[^/#\\n]*\\bvar_dump\\s*\\([^;]*\\bis_int\\s*\\(",
          flags: "im",
          linePattern: "\\bis_int\\s*\\(",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "intval",
          label: "Use <strong>intval()</strong>",
          pattern: "^[^/#\\n]*\\bintval\\s*\\(",
          flags: "im",
          linePattern: "\\bintval\\s*\\(",
          lineFlags: "i"
        }
      ],
      commonMistakes: [
        { pattern: "^\\s*(//|#).*\\b(echo|print)\\b", flags: "im", msg: "Your code looks <strong>commented out</strong>. Remove the <code class='w3-codespan'>//</code> at the start of the line." }
      ]
    }
  ]
};
