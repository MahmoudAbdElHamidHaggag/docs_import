window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "regex",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Use <code class='w3-codespan'>preg_match()</code> with the pattern <code class='w3-codespan'>/w3schools/i</code> to search the text <code class='w3-codespan'>Visit W3Schools</code> and print the result</li>" +
        "<li style='margin-top:8px'>Use <code class='w3-codespan'>preg_replace()</code> to remove all digits from <code class='w3-codespan'>a1b2c3</code> and print the new text</li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The program should print:<br><code class='w3-codespan'>1</code><br><code class='w3-codespan'>abc</code></p>",
      starter:
        "<?php\n" +
        "// Write your PHP code below\n" +
        "\n" +
        "?>\n",
      solution:
        "<?php\n" +
        "// Write your PHP code below\n" +
        "echo preg_match(\"/w3schools/i\", \"Visit W3Schools\") . \"\\n\";\n" +
        "echo preg_replace(\"/[0-9]/\", \"\", \"a1b2c3\") . \"\\n\";\n" +
        "?>\n",
      expectedOutput: "1\nabc",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "pregMatch",
          label: "Search with <strong>preg_match()</strong>",
          pattern: "^(?:[^/#\\n]|/(?![/*]))*\\bpreg_match\\s*\\(",
          flags: "im",
          linePattern: "\\bpreg_match\\s*\\(",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "pregReplace",
          label: "Remove the digits with <strong>preg_replace()</strong>",
          pattern: "^(?:[^/#\\n]|/(?![/*]))*\\bpreg_replace\\s*\\(",
          flags: "im",
          linePattern: "\\bpreg_replace\\s*\\(",
          lineFlags: "i"
        }
      ],
      commonMistakes: [
        { pattern: "^\\s*(//|#).*\\b(echo|print)\\b", flags: "im", msg: "Your code looks <strong>commented out</strong>. Remove the <code class='w3-codespan'>//</code> at the start of the line." }
      ]
    }
  ]
};
