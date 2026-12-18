window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "chmod",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Use <code class='w3-codespan'>chmod 755</code> on <code class='w3-codespan'>backup.sh</code>, so everyone can run it</li>" +
        "<li style='margin-top:8px'>Use <code class='w3-codespan'>chmod 444</code> on <code class='w3-codespan'>notes.txt</code>, so it is read only for everyone</li>" +
        "<li style='margin-top:8px'>Print the numeric mode and name of both files, <code class='w3-codespan'>backup.sh</code> first, with <code class='w3-codespan'>stat -c '%a %n'</code></li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The script should print:<br><code class='w3-codespan'>755 backup.sh</code><br><code class='w3-codespan'>444 notes.txt</code></p>",
      starter:
        "#!/bin/bash\n" +
        "# A scratch folder with two files to work with\n" +
        "cd \"$(mktemp -d)\"\n" +
        "printf '#!/bin/bash\\necho \"Backup done\"\\n' > backup.sh\n" +
        "printf 'top secret\\n' > notes.txt\n" +
        "\n" +
        "# Write your Bash code below\n" +
        "\n",
      solution:
        "#!/bin/bash\n" +
        "# A scratch folder with two files to work with\n" +
        "cd \"$(mktemp -d)\"\n" +
        "printf '#!/bin/bash\\necho \"Backup done\"\\n' > backup.sh\n" +
        "printf 'top secret\\n' > notes.txt\n" +
        "\n" +
        "# Write your Bash code below\n" +
        "chmod 755 backup.sh\n" +
        "chmod 444 notes.txt\n" +
        "stat -c '%a %n' backup.sh notes.txt\n",
      expectedOutput: "755 backup.sh\n444 notes.txt",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "chmod755",
          label: "Set <strong>755</strong> on backup.sh",
          pattern: "^[^#\\n]*\\bchmod\\s+(?:-[a-zA-Z]+\\s+)*(?:0?755|u=rwx,go=rx|u=rwx,g=rx,o=rx)\\s+[\"']?(?:\\./)?backup\\.sh\\b",
          flags: "im",
          linePattern: "\\bchmod\\b[^\\n]*backup\\.sh",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "chmod444",
          label: "Set <strong>444</strong> on notes.txt",
          pattern: "^[^#\\n]*\\bchmod\\s+(?:-[a-zA-Z]+\\s+)*(?:0?444|a=r|ugo=r|u=r,go=r|u=r,g=r,o=r)\\s+[\"']?(?:\\./)?notes\\.txt\\b",
          flags: "im",
          linePattern: "\\bchmod\\b[^\\n]*notes\\.txt",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "statMode",
          label: "Print the modes with <strong>stat -c '%a %n'</strong>",
          pattern: "^[^#\\n]*\\bstat\\b(?=[^\\n|;]*(?:\\s-c\\s*|\\s--format=)[\"']?%a\\b)",
          flags: "m",
          linePattern: "\\bstat\\b",
          lineFlags: "i"
        }
      ],
      commonMistakes: [
        { pattern: "^\\s*#(?!!)\\s*(echo|printf)\\b", flags: "im", msg: "Your code looks <strong>commented out</strong>. Remove the <code class='w3-codespan'>#</code> at the start of the line." }
      ]
    }
  ]
};
