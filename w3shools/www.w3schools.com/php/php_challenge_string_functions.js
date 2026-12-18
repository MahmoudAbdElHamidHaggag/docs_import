window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "string_functions",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Create a variable <code class='w3-codespan'>$txt</code> with the text <strong>Hello world!</strong></li>" +
        "<li style='margin-top:8px'>Print the length of <code class='w3-codespan'>$txt</code> with <code class='w3-codespan'>strlen()</code>, followed by a new line (<code class='w3-codespan'>\"\\n\"</code>)</li>" +
        "<li style='margin-top:8px'>Then print the number of words in <code class='w3-codespan'>$txt</code> with <code class='w3-codespan'>str_word_count()</code></li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The program should print two lines:<br><code class='w3-codespan'>12</code><br><code class='w3-codespan'>2</code></p>",
      starter:
        "<?php\n" +
        "// Write your PHP code below\n" +
        "\n" +
        "?>\n",
      solution:
        "<?php\n" +
        "// Write your PHP code below\n" +
        "$txt = \"Hello world!\";\n" +
        "echo strlen($txt) . \"\\n\";\n" +
        "echo str_word_count($txt);\n" +
        "?>\n",
      expectedOutput: "12\n2",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "txtVar",
          label: "Create a <strong>variable</strong> with the text",
          pattern: "^[^/#\\n]*\\$\\w+\\s*=\\s*([\"']|<<<)",
          flags: "im",
          linePattern: "\\$\\w+\\s*=\\s*[\"']",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "strlen",
          label: "Use <strong>strlen()</strong>",
          pattern: "^[^/#\\n]*\\bstrlen\\s*\\(",
          flags: "im",
          linePattern: "\\bstrlen\\s*\\(",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "wordCount",
          label: "Use <strong>str_word_count()</strong>",
          pattern: "^[^/#\\n]*\\bstr_word_count\\s*\\(",
          flags: "im",
          linePattern: "\\bstr_word_count\\s*\\(",
          lineFlags: "i"
        }
      ],
      commonMistakes: [
        { pattern: "^\\s*(//|#).*\\b(echo|print)\\b", flags: "im", msg: "Your code looks <strong>commented out</strong>. Remove the <code class='w3-codespan'>//</code> at the start of the line." }
      ]
    }
  ]
};
