window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "xargs",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Send the lines of <code class='w3-codespan'>colors.txt</code> into <code class='w3-codespan'>xargs</code> with a pipe (<code class='w3-codespan'>|</code>)</li>" +
        "<li style='margin-top:8px'>Use <code class='w3-codespan'>-n 1</code> so <code class='w3-codespan'>xargs</code> runs <code class='w3-codespan'>echo Color:</code> once for each color</li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The script should print:<br><code class='w3-codespan'>Color: red</code><br><code class='w3-codespan'>Color: green</code><br><code class='w3-codespan'>Color: blue</code></p>",
      starter:
        "#!/bin/bash\n" +
        "# A scratch folder with a file to work with\n" +
        "cd \"$(mktemp -d)\"\n" +
        "printf 'red\\ngreen\\nblue\\n' > colors.txt\n" +
        "\n" +
        "# Write your Bash code below\n" +
        "\n",
      solution:
        "#!/bin/bash\n" +
        "# A scratch folder with a file to work with\n" +
        "cd \"$(mktemp -d)\"\n" +
        "printf 'red\\ngreen\\nblue\\n' > colors.txt\n" +
        "\n" +
        "# Write your Bash code below\n" +
        "cat colors.txt | xargs -n 1 echo Color:\n",
      expectedOutput: "Color: red\nColor: green\nColor: blue",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "pipeXargs",
          label: "Pipe the lines into <strong>xargs</strong>",
          pattern: "^[^#\\n]*\\|\\s*xargs\\b",
          flags: "im",
          linePattern: "\\bxargs\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "xargsN1",
          label: "Run <strong>echo</strong> once per item with <strong>-n 1</strong>",
          pattern: "^[^#\\n]*\\bxargs\\s+(?:-\\S+\\s+)*(?:-n\\s*1|--max-args[= ]1)\\s+(?:-\\S+\\s+)*echo\\b",
          flags: "im",
          linePattern: "\\bxargs\\b",
          lineFlags: "i"
        }
      ],
      commonMistakes: [
        { pattern: "^\\s*#(?!!)\\s*(echo|printf)\\b", flags: "im", msg: "Your code looks <strong>commented out</strong>. Remove the <code class='w3-codespan'>#</code> at the start of the line." }
      ]
    }
  ]
};
