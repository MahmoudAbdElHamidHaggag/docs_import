window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "cat",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Join <code class='w3-codespan'>part1.txt</code> and <code class='w3-codespan'>part2.txt</code> (in that order) into a new file <code class='w3-codespan'>poem.txt</code> with <code class='w3-codespan'>cat</code> and <code class='w3-codespan'>&gt;</code></li>" +
        "<li style='margin-top:8px'>Show the content of <code class='w3-codespan'>poem.txt</code> with <code class='w3-codespan'>cat</code></li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The script should print:<br><code class='w3-codespan'>Roses are red</code><br><code class='w3-codespan'>Violets are blue</code><br><code class='w3-codespan'>Bash is fun</code><br><code class='w3-codespan'>And so are you</code></p>",
      starter:
        "#!/bin/bash\n" +
        "# A scratch folder with files to work with\n" +
        "cd \"$(mktemp -d)\"\n" +
        "printf 'Roses are red\\nViolets are blue\\n' > part1.txt\n" +
        "printf 'Bash is fun\\nAnd so are you\\n' > part2.txt\n" +
        "\n" +
        "# Write your Bash code below\n" +
        "\n",
      solution:
        "#!/bin/bash\n" +
        "# A scratch folder with files to work with\n" +
        "cd \"$(mktemp -d)\"\n" +
        "printf 'Roses are red\\nViolets are blue\\n' > part1.txt\n" +
        "printf 'Bash is fun\\nAnd so are you\\n' > part2.txt\n" +
        "\n" +
        "# Write your Bash code below\n" +
        "cat part1.txt part2.txt > poem.txt\n" +
        "cat poem.txt\n",
      expectedOutput: "Roses are red\nViolets are blue\nBash is fun\nAnd so are you",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "catJoin",
          label: "Join the files with <strong>cat</strong> and <strong>&gt;</strong>",
          pattern: "^[^#\\n]*\\bcat\\b[^\\n;|&#]*>|^[^#\\n]*>[^\\n;|&#]*\\bcat\\b",
          flags: "im",
          linePattern: "\\bcat\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "catShow",
          label: "Show the file with <strong>cat</strong>",
          pattern: "^(?:[^#\\n]*[;&]\\s*)?[^#\\n>;&]*\\bcat\\s+(?:-\\S+\\s+)*(?:<\\s*)?(?![\"']?(?:\\./)?part)[^\\s;&|>#][^\\n>;&|#]*(?=$|[;&|#])",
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
