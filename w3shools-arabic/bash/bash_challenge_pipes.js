window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "pipes",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Sort the lines of <code class='w3-codespan'>colors.txt</code> with <code class='w3-codespan'>sort</code></li>" +
        "<li style='margin-top:8px'>Pipe (<code class='w3-codespan'>|</code>) the sorted lines into <code class='w3-codespan'>uniq</code> to remove the duplicates</li>" +
        "<li style='margin-top:8px'>Pipe that into <code class='w3-codespan'>wc -l</code> to count how many different colors there are</li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The script should print:<br><code class='w3-codespan'>4</code></p>",
      starter:
        "#!/bin/bash\n" +
        "# A scratch folder with a file to work with\n" +
        "cd \"$(mktemp -d)\"\n" +
        "printf 'red\\nred\\nblue\\ngreen\\nblue\\nyellow\\nred\\n' > colors.txt\n" +
        "\n" +
        "# Write your Bash code below\n" +
        "\n",
      solution:
        "#!/bin/bash\n" +
        "# A scratch folder with a file to work with\n" +
        "cd \"$(mktemp -d)\"\n" +
        "printf 'red\\nred\\nblue\\ngreen\\nblue\\nyellow\\nred\\n' > colors.txt\n" +
        "\n" +
        "# Write your Bash code below\n" +
        "sort colors.txt | uniq | wc -l\n",
      expectedOutput: "4",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "sortFile",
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
          label: "Pipe the sorted lines into <strong>uniq</strong>",
          pattern: "^[^#\\n]*\\bsort\\b[^\\n|]*\\|\\s*uniq\\b",
          flags: "im",
          linePattern: "\\|\\s*uniq\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "pipeWc",
          label: "Count the lines with <strong>| wc -l</strong>",
          pattern: "^[^#\\n]*\\|\\s*wc\\s+(?:-l|--lines)\\b",
          flags: "im",
          linePattern: "\\bwc\\b",
          lineFlags: "i"
        }
      ],
      commonMistakes: [
        { pattern: "^\\s*#(?!!)\\s*(echo|printf)\\b", flags: "im", msg: "Your code looks <strong>commented out</strong>. Remove the <code class='w3-codespan'>#</code> at the start of the line." }
      ]
    }
  ]
};
