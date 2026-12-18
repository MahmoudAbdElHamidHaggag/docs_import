window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "wc",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Use <code class='w3-codespan'>grep</code> to find the lines in <code class='w3-codespan'>todo.txt</code> that contain <strong>done</strong></li>" +
        "<li style='margin-top:8px'>Pipe them into <code class='w3-codespan'>wc -l</code> to count them</li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The script should print:<br><code class='w3-codespan'>3</code></p>",
      starter:
        "#!/bin/bash\n" +
        "# A scratch folder with a file to work with\n" +
        "cd \"$(mktemp -d)\"\n" +
        "printf 'buy milk - done\\ncall Anna - open\\nfix bike - done\\npay bills - done\\nwrite report - open\\n' > todo.txt\n" +
        "\n" +
        "# Write your Bash code below\n" +
        "\n",
      solution:
        "#!/bin/bash\n" +
        "# A scratch folder with a file to work with\n" +
        "cd \"$(mktemp -d)\"\n" +
        "printf 'buy milk - done\\ncall Anna - open\\nfix bike - done\\npay bills - done\\nwrite report - open\\n' > todo.txt\n" +
        "\n" +
        "# Write your Bash code below\n" +
        "grep 'done' todo.txt | wc -l\n",
      expectedOutput: "3",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "grepDone",
          label: "Find the <strong>done</strong> lines with <strong>grep</strong>",
          pattern: "^[^#\\n]*\\bgrep\\b[^|\\n;#]*\\bdone\\b",
          flags: "im",
          linePattern: "\\bgrep\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "pipeWc",
          label: "Count them by piping into <strong>wc -l</strong>",
          pattern: "^[^#\\n]*\\bgrep\\b[^\\n#]*\\|\\s*wc\\s+(?:-l|--lines)\\b",
          flags: "im",
          linePattern: "\\bwc\\b",
          lineFlags: "i"
        }
      ],
      commonMistakes: [
        { pattern: "^\\s*#(?!!)\\s*(echo|printf)\\b", flags: "im", msg: "Your code looks <strong>commented out</strong>. Remove the <code class='w3-codespan'>#</code> at the start of the line." }
      ]
    }
  ]
};
