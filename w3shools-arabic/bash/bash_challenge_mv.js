window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "mv",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Rename <code class='w3-codespan'>draft.txt</code> to <code class='w3-codespan'>final.txt</code> with <code class='w3-codespan'>mv</code></li>" +
        "<li style='margin-top:8px'>Move <code class='w3-codespan'>final.txt</code> into the <code class='w3-codespan'>archive</code> folder with <code class='w3-codespan'>mv</code></li>" +
        "<li style='margin-top:8px'>List the current folder with <code class='w3-codespan'>ls</code>, then list the <code class='w3-codespan'>archive</code> folder with <code class='w3-codespan'>ls</code></li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The script should print:<br><code class='w3-codespan'>archive</code><br><code class='w3-codespan'>final.txt</code></p>",
      starter:
        "#!/bin/bash\n" +
        "# A scratch folder with files to work with\n" +
        "cd \"$(mktemp -d)\"\n" +
        "mkdir archive\n" +
        "printf 'my notes\\n' > draft.txt\n" +
        "\n" +
        "# Write your Bash code below\n" +
        "\n",
      solution:
        "#!/bin/bash\n" +
        "# A scratch folder with files to work with\n" +
        "cd \"$(mktemp -d)\"\n" +
        "mkdir archive\n" +
        "printf 'my notes\\n' > draft.txt\n" +
        "\n" +
        "# Write your Bash code below\n" +
        "mv draft.txt final.txt\n" +
        "mv final.txt archive\n" +
        "ls\n" +
        "ls archive\n",
      expectedOutput: "archive\nfinal.txt",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "mvRename",
          label: "Rename with <strong>mv</strong>",
          pattern: "^[^#\\n]*\\bmv\\s+\\S",
          flags: "im",
          linePattern: "\\bmv\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "mvMove",
          label: "Move into archive with a second <strong>mv</strong>",
          pattern: "^[^#\\n]*\\bmv\\s+\\S[^\\n]*?(?:(?:;|&&)[^#\\n]*|\\n(?:[^\\n]*\\n)*?[^#\\n]*)\\bmv\\s+[^\\n;|&#]*(?:archive|\\$)",
          flags: "im",
          linePattern: "\\bmv\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "lsBoth",
          label: "List with <strong>ls</strong>",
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
