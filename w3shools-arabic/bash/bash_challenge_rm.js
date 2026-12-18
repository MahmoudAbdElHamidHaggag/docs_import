window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "rm",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Remove both <code class='w3-codespan'>.log</code> files with <code class='w3-codespan'>rm</code> (one command with <code class='w3-codespan'>*.log</code> works)</li>" +
        "<li style='margin-top:8px'>Remove the <code class='w3-codespan'>tmp</code> folder and everything inside it with <code class='w3-codespan'>rm</code> and the <code class='w3-codespan'>-r</code> option</li>" +
        "<li style='margin-top:8px'>List the folder with <code class='w3-codespan'>ls</code></li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The script should print:<br><code class='w3-codespan'>notes.txt</code><br><code class='w3-codespan'>todo.txt</code></p>",
      starter:
        "#!/bin/bash\n" +
        "# A scratch folder with files to work with\n" +
        "cd \"$(mktemp -d)\"\n" +
        "touch error.log debug.log notes.txt todo.txt\n" +
        "mkdir tmp\n" +
        "touch tmp/cache.dat\n" +
        "\n" +
        "# Write your Bash code below\n" +
        "\n",
      solution:
        "#!/bin/bash\n" +
        "# A scratch folder with files to work with\n" +
        "cd \"$(mktemp -d)\"\n" +
        "touch error.log debug.log notes.txt todo.txt\n" +
        "mkdir tmp\n" +
        "touch tmp/cache.dat\n" +
        "\n" +
        "# Write your Bash code below\n" +
        "rm *.log\n" +
        "rm -r tmp\n" +
        "ls\n",
      expectedOutput: "notes.txt\ntodo.txt",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "rmLogs",
          label: "Remove the log files with <strong>rm</strong>",
          pattern: "^[^#\\n]*\\brm\\b[^\\n;|&#]*\\.log\\b",
          flags: "im",
          linePattern: "\\brm\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "rmR",
          label: "Remove the folder with <strong>rm -r</strong>",
          pattern: "^[^#\\n]*\\brm\\b(?=[^\\n;|&#]*\\s(?:-[a-zA-Z0-9]*[r]|--recursive\\b))(?=[^\\n;|&#]*\\btmp\\b)",
          flags: "im",
          linePattern: "\\brm\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "lsFolder",
          label: "List the folder with <strong>ls</strong>",
          pattern: "^[^#\\n]*\\bls\\b",
          flags: "im",
          linePattern: "\\bls\\b",
          lineFlags: "i"
        }
      ],
      commonMistakes: [
        { pattern: "^\\s*#(?!!)\\s*(echo|printf)\\b", flags: "im", msg: "Your code looks <strong>commented out</strong>. Remove the <code class='w3-codespan'>#</code> at the start of the line." }
      ]
    }
  ]
};
