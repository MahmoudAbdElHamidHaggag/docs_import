window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "find",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Use <code class='w3-codespan'>find</code>, starting in the current folder (<code class='w3-codespan'>.</code>), with <code class='w3-codespan'>-name</code> to search for names ending in <code class='w3-codespan'>.log</code></li>" +
        "<li style='margin-top:8px'>Add <code class='w3-codespan'>-type f</code> so only files are found (the folder <code class='w3-codespan'>logs/old.log</code> must not be listed)</li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The script should print:<br><code class='w3-codespan'>./logs/app.log</code></p>",
      starter:
        "#!/bin/bash\n" +
        "# A scratch folder with some files and folders to search\n" +
        "cd \"$(mktemp -d)\"\n" +
        "mkdir -p logs/old.log\n" +
        "touch notes.txt logs/app.log logs/app.txt\n" +
        "\n" +
        "# Write your Bash code below\n" +
        "\n",
      solution:
        "#!/bin/bash\n" +
        "# A scratch folder with some files and folders to search\n" +
        "cd \"$(mktemp -d)\"\n" +
        "mkdir -p logs/old.log\n" +
        "touch notes.txt logs/app.log logs/app.txt\n" +
        "\n" +
        "# Write your Bash code below\n" +
        "find . -type f -name \"*.log\"\n",
      expectedOutput: "./logs/app.log",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "findName",
          label: "Search by name with <strong>find</strong> and <strong>-name</strong>",
          pattern: "^[^#\\n]*\\bfind\\b[^\\n]*-(?:name|iname)\\s+[\"']?\\\\?\\*\\.log\\b",
          flags: "im",
          linePattern: "\\bfind\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "typeF",
          label: "Only files with <strong>-type f</strong>",
          pattern: "^[^#\\n]*\\bfind\\b[^\\n]*-type\\s+f\\b",
          flags: "im",
          linePattern: "\\bfind\\b",
          lineFlags: "i"
        }
      ],
      commonMistakes: [
        { pattern: "^\\s*#(?!!)\\s*(echo|printf)\\b", flags: "im", msg: "Your code looks <strong>commented out</strong>. Remove the <code class='w3-codespan'>#</code> at the start of the line." }
      ]
    }
  ]
};
