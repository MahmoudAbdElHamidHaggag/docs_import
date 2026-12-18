window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "uniq",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Sort <code class='w3-codespan'>colors.txt</code> with <code class='w3-codespan'>sort</code>, so equal lines end up next to each other</li>" +
        "<li style='margin-top:8px'>Pipe the result into <code class='w3-codespan'>uniq -d</code> to print only the colors that appear more than once</li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The script should print:<br><code class='w3-codespan'>blue</code><br><code class='w3-codespan'>red</code></p>",
      starter:
        "#!/bin/bash\n" +
        "# A scratch folder with a file to work with\n" +
        "cd \"$(mktemp -d)\"\n" +
        "printf 'red\\nblue\\nred\\ngreen\\nblue\\nred\\n' > colors.txt\n" +
        "\n" +
        "# Write your Bash code below\n" +
        "\n",
      solution:
        "#!/bin/bash\n" +
        "# A scratch folder with a file to work with\n" +
        "cd \"$(mktemp -d)\"\n" +
        "printf 'red\\nblue\\nred\\ngreen\\nblue\\nred\\n' > colors.txt\n" +
        "\n" +
        "# Write your Bash code below\n" +
        "sort colors.txt | uniq -d\n",
      expectedOutput: "blue\nred",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "sortFirst",
          label: "Sort the lines with <strong>sort</strong>",
          pattern: "^[^#\\n]*\\bsort\\b",
          flags: "im",
          linePattern: "\\bsort\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "pipeUniq",
          label: "Pipe into <strong>uniq -d</strong>",
          pattern: "^[^#\\n]*\\bsort\\b[^\\n#]*\\|\\s*uniq\\s+(?:-[a-zA-Z]*[d]|--repeated)\\b",
          flags: "im",
          linePattern: "\\buniq\\b",
          lineFlags: "i"
        }
      ],
      commonMistakes: [
        { pattern: "^\\s*#(?!!)\\s*(echo|printf)\\b", flags: "im", msg: "Your code looks <strong>commented out</strong>. Remove the <code class='w3-codespan'>#</code> at the start of the line." }
      ]
    }
  ]
};
