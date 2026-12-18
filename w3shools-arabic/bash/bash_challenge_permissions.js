window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "permissions",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Print the permissions of <code class='w3-codespan'>app.sh</code> as letters with <code class='w3-codespan'>stat -c '%A'</code></li>" +
        "<li style='margin-top:8px'>Print the permissions of <code class='w3-codespan'>data.txt</code> as a number with <code class='w3-codespan'>stat -c '%a'</code></li>" +
        "<li style='margin-top:8px'>Test <code class='w3-codespan'>data.txt</code> with <code class='w3-codespan'>-w</code> and print the line <code class='w3-codespan'>data.txt is read-only</code>, but only when the file is <strong>not</strong> writable</li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The script should print:<br><code class='w3-codespan'>-rwxr-xr-x</code><br><code class='w3-codespan'>444</code><br><code class='w3-codespan'>data.txt is read-only</code></p>",
      starter:
        "#!/bin/bash\n" +
        "# A scratch folder with two files and their permissions\n" +
        "cd \"$(mktemp -d)\"\n" +
        "printf '#!/bin/bash\\necho \"Running\"\\n' > app.sh\n" +
        "printf 'version 1\\n' > data.txt\n" +
        "chmod 755 app.sh; chmod 444 data.txt\n" +
        "\n" +
        "# Write your Bash code below\n" +
        "\n",
      solution:
        "#!/bin/bash\n" +
        "# A scratch folder with two files and their permissions\n" +
        "cd \"$(mktemp -d)\"\n" +
        "printf '#!/bin/bash\\necho \"Running\"\\n' > app.sh\n" +
        "printf 'version 1\\n' > data.txt\n" +
        "chmod 755 app.sh; chmod 444 data.txt\n" +
        "\n" +
        "# Write your Bash code below\n" +
        "stat -c '%A' app.sh\n" +
        "stat -c '%a' data.txt\n" +
        "[ ! -w data.txt ] && echo \"data.txt is read-only\"\n",
      expectedOutput: "-rwxr-xr-x\n444\ndata.txt is read-only",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "statLetters",
          label: "Letters with <strong>stat -c '%A'</strong>",
          pattern: "^[^#\\n]*\\bstat\\b(?=[^\\n|;]*(?:\\s-c\\s*|\\s--format=)[\"']?%A\\b)(?=[^\\n|;]*\\s[\"']?(?:\\./)?app\\.sh\\b)",
          flags: "m",
          linePattern: "\\bstat\\b[^\\n]*%A",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "statNumber",
          label: "A number with <strong>stat -c '%a'</strong>",
          pattern: "^[^#\\n]*\\bstat\\b(?=[^\\n|;]*(?:\\s-c\\s*|\\s--format=)[\"']?%a\\b)(?=[^\\n|;]*\\s[\"']?(?:(?:\\./)?data\\.txt\\b|\\$\\{?\\w+))",
          flags: "m",
          linePattern: "\\bstat\\b[^\\n]*%a",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "testW",
          label: "Test with <strong>-w</strong>",
          pattern: "^[^#\\n]*(?:\\[\\[?|\\btest)\\s+(?:!\\s+)?-[w]\\s+[\"']?(?:(?:\\./)?data\\.txt\\b|\\$\\{?\\w+)",
          flags: "m",
          linePattern: "\\s-w\\s",
          lineFlags: "i"
        }
      ],
      commonMistakes: [
        { pattern: "^\\s*#(?!!)\\s*(echo|printf)\\b", flags: "im", msg: "Your code looks <strong>commented out</strong>. Remove the <code class='w3-codespan'>#</code> at the start of the line." }
      ]
    }
  ]
};
