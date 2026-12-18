window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "redirection",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Use <code class='w3-codespan'>&gt;</code> to write the line <code class='w3-codespan'>First line</code> into a file named <code class='w3-codespan'>log.txt</code></li>" +
        "<li style='margin-top:8px'>Use <code class='w3-codespan'>&gt;&gt;</code> to add the line <code class='w3-codespan'>Second line</code> to the end of <code class='w3-codespan'>log.txt</code></li>" +
        "<li style='margin-top:8px'>Show the content of <code class='w3-codespan'>log.txt</code> with <code class='w3-codespan'>cat</code></li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The script should print:<br><code class='w3-codespan'>First line</code><br><code class='w3-codespan'>Second line</code></p>",
      starter:
        "#!/bin/bash\n" +
        "# A scratch folder to work in\n" +
        "cd \"$(mktemp -d)\"\n" +
        "\n" +
        "# Write your Bash code below\n" +
        "\n",
      solution:
        "#!/bin/bash\n" +
        "# A scratch folder to work in\n" +
        "cd \"$(mktemp -d)\"\n" +
        "\n" +
        "# Write your Bash code below\n" +
        "echo \"First line\" > log.txt\n" +
        "echo \"Second line\" >> log.txt\n" +
        "cat log.txt\n",
      expectedOutput: "First line\nSecond line",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "writeFile",
          label: "Write to the file with <strong>&gt;</strong>",
          pattern: "^[^#\\n]*(?:^|[^>\\n])>[ \\t]*[\"']?(\\./)?log\\.txt\\b",
          flags: "im",
          linePattern: "(?:^|[^>])>[ \\t]*[\"']?(\\./)?log\\.txt",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "appendFile",
          label: "Append to the file with <strong>&gt;&gt;</strong>",
          pattern: "^[^#\\n]*>>[ \\t]*[\"']?(\\./)?log\\.txt\\b",
          flags: "im",
          linePattern: ">>",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "catFile",
          label: "Show the file with <strong>cat</strong>",
          pattern: "^[^#\\n]*\\bcat\\b[^\\n]*log\\.txt\\b",
          flags: "im",
          linePattern: "\\bcat\\b",
          lineFlags: "i"
        }
      ],
      commonMistakes: [
        { pattern: "^\\s*#(?!!)\\s*(echo|printf)\\b", flags: "im", msg: "Your code looks <strong>commented out</strong>. Remove the <code class='w3-codespan'>#</code> at the start of the line." }
      ]
    }
  ]
};
