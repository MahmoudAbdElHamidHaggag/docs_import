window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "cd",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Move into the <code class='w3-codespan'>docs/2026</code> folder with <code class='w3-codespan'>cd</code></li>" +
        "<li style='margin-top:8px'>List what is there with <code class='w3-codespan'>ls</code></li>" +
        "<li style='margin-top:8px'>Go up one level with <code class='w3-codespan'>cd ..</code> and list again with <code class='w3-codespan'>ls</code></li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The script should print:<br><code class='w3-codespan'>report.txt</code><br><code class='w3-codespan'>2026</code><br><code class='w3-codespan'>readme.txt</code></p>",
      starter:
        "#!/bin/bash\n" +
        "# A scratch folder with files to work with\n" +
        "cd \"$(mktemp -d)\"\n" +
        "mkdir -p docs/2026\n" +
        "touch docs/readme.txt docs/2026/report.txt\n" +
        "\n" +
        "# Write your Bash code below\n" +
        "\n",
      solution:
        "#!/bin/bash\n" +
        "# A scratch folder with files to work with\n" +
        "cd \"$(mktemp -d)\"\n" +
        "mkdir -p docs/2026\n" +
        "touch docs/readme.txt docs/2026/report.txt\n" +
        "\n" +
        "# Write your Bash code below\n" +
        "cd docs/2026\n" +
        "ls\n" +
        "cd ..\n" +
        "ls\n",
      expectedOutput: "report.txt\n2026\nreadme.txt",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "cdInto",
          label: "Move into the folder with <strong>cd</strong>",
          pattern: "^[^#\\n]*\\bcd\\s+(?![\"']?\\$\\(\\s*mktemp)(?![\"']?(?:\\.\\.|-|~|/)[\"']?(?:\\s|;|&|\\||$))[\"']?[^\\s;&|#]",
          flags: "im",
          linePattern: "\\bcd\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "lsHere",
          label: "List with <strong>ls</strong>",
          pattern: "^[^#\\n]*\\bls\\b",
          flags: "im",
          linePattern: "\\bls\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "cdUp",
          label: "Go up with <strong>cd ..</strong>",
          pattern: "^[^#\\n]*\\bcd\\s+[\"']?\\.\\./?[\"']?(?=\\s|;|&|\\||$)",
          flags: "im",
          linePattern: "\\bcd\\s+[\"']?\\.\\.",
          lineFlags: "i"
        }
      ],
      commonMistakes: [
        { pattern: "^\\s*#(?!!)\\s*(echo|printf)\\b", flags: "im", msg: "Your code looks <strong>commented out</strong>. Remove the <code class='w3-codespan'>#</code> at the start of the line." }
      ]
    }
  ]
};
