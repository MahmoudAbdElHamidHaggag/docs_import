window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "sed",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Use <code class='w3-codespan'>sed</code> with the <code class='w3-codespan'>s</code> command to replace <strong>World</strong> with <strong>Bash</strong> in <code class='w3-codespan'>greeting.txt</code></li>" +
        "<li style='margin-top:8px'>Add the <code class='w3-codespan'>g</code> flag so every match on a line is replaced, not just the first</li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The script should print:<br><code class='w3-codespan'>Hello Bash</code><br><code class='w3-codespan'>Bash meets Bash</code><br><code class='w3-codespan'>Small world</code></p>",
      starter:
        "#!/bin/bash\n" +
        "# A scratch folder with a file to work with\n" +
        "cd \"$(mktemp -d)\"\n" +
        "printf 'Hello World\\nWorld meets World\\nSmall world\\n' > greeting.txt\n" +
        "\n" +
        "# Write your Bash code below\n" +
        "\n",
      solution:
        "#!/bin/bash\n" +
        "# A scratch folder with a file to work with\n" +
        "cd \"$(mktemp -d)\"\n" +
        "printf 'Hello World\\nWorld meets World\\nSmall world\\n' > greeting.txt\n" +
        "\n" +
        "# Write your Bash code below\n" +
        "sed 's/World/Bash/g' greeting.txt\n",
      expectedOutput: "Hello Bash\nBash meets Bash\nSmall world",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "sedReplace",
          label: "Replace <strong>World</strong> with <strong>Bash</strong> using <strong>sed 's/.../.../'</strong>",
          pattern: "^[^#\\n]*\\bsed\\b[^\\n]*\\bs([/|:,@])World\\1Bash\\1",
          flags: "im",
          linePattern: "\\bsed\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "sedGlobal",
          label: "Replace every match with the <strong>g</strong> flag",
          pattern: "^[^#\\n]*\\bsed\\b[^\\n]*\\bs([/|:,@])World\\1Bash\\1[a-zA-Z0-9]*[g]",
          flags: "im",
          linePattern: "\\bsed\\b",
          lineFlags: "i"
        }
      ],
      commonMistakes: [
        { pattern: "^\\s*#(?!!)\\s*(echo|printf)\\b", flags: "im", msg: "Your code looks <strong>commented out</strong>. Remove the <code class='w3-codespan'>#</code> at the start of the line." }
      ]
    }
  ]
};
