window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "comments",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Write a single-line comment of your own, starting with <code class='w3-codespan'>//</code> or <code class='w3-codespan'>#</code></li>" +
        "<li style='margin-top:8px'>Write a multi-line comment, between <code class='w3-codespan'>/*</code> and <code class='w3-codespan'>*/</code></li>" +
        "<li style='margin-top:8px'>Print <code class='w3-codespan'>Welcome Home!</code></li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The comments are ignored, so the program should only print:<br><code class='w3-codespan'>Welcome Home!</code></p>",
      starter:
        "<?php\n" +
        "// Write your PHP code below\n" +
        "\n" +
        "?>\n",
      solution:
        "<?php\n" +
        "// Write your PHP code below\n" +
        "// Output welcome message\n" +
        "/* This is a\n" +
        "multi-line comment */\n" +
        "echo \"Welcome Home!\\n\";\n" +
        "?>\n",
      expectedOutput: "Welcome Home!",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "singleLine",
          label: "Write a <strong>single-line comment</strong> (// or #)",
          pattern: "(^|;)[ \\t]*(//|#)(?![ \\t]*Write your PHP code below)[^\\n]*\\S",
          flags: "im",
          linePattern: "(//|#)",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "multiLine",
          label: "Write a <strong>multi-line comment</strong> (/* ... */)",
          pattern: "/\\*[\\s\\S]*?\\*/",
          flags: "im",
          linePattern: "/\\*|\\*/",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "printWelcome",
          label: "<strong>Print</strong> the text",
          pattern: "^[^/#\\n]*\\b(echo|print)\\b",
          flags: "im",
          linePattern: "\\b(echo|print)\\b",
          lineFlags: "i"
        }
      ],
      commonMistakes: [
        { pattern: "^\\s*(//|#).*\\b(echo|print)\\b", flags: "im", msg: "Your code looks <strong>commented out</strong>. Remove the <code class='w3-codespan'>//</code> at the start of the line." }
      ]
    }
  ]
};
