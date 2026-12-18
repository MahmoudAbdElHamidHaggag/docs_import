window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "tr",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Send the text of <code class='w3-codespan'>title.txt</code> into <code class='w3-codespan'>tr</code> (with <code class='w3-codespan'>cat</code> and a pipe, or with <code class='w3-codespan'>&lt;</code>) and turn the lowercase letters into uppercase</li>" +
        "<li style='margin-top:8px'>Use <code class='w3-codespan'>tr -s</code> in the same pipeline to squeeze the repeated spaces into one</li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The script should print:<br><code class='w3-codespan'>BASH IS FUN</code></p>",
      starter:
        "#!/bin/bash\n" +
        "# A scratch folder with a file to work with\n" +
        "cd \"$(mktemp -d)\"\n" +
        "printf 'bash   is    fun\\n' > title.txt\n" +
        "\n" +
        "# Write your Bash code below\n" +
        "\n",
      solution:
        "#!/bin/bash\n" +
        "# A scratch folder with a file to work with\n" +
        "cd \"$(mktemp -d)\"\n" +
        "printf 'bash   is    fun\\n' > title.txt\n" +
        "\n" +
        "# Write your Bash code below\n" +
        "cat title.txt | tr 'a-z' 'A-Z' | tr -s ' '\n",
      expectedOutput: "BASH IS FUN",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "trUpper",
          label: "Turn lowercase into uppercase with <strong>tr</strong>",
          pattern: "^[^#\\n]*\\btr\\s+[\"']?\\[?(?:a-z|\\[:lower:\\])\\]?[\"']?\\s+[\"']?\\[?(?:A-Z|\\[:upper:\\])",
          flags: "im",
          linePattern: "\\btr\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "trSqueeze",
          label: "Squeeze the spaces with <strong>tr -s</strong>",
          pattern: "^[^#\\n]*\\btr\\s+(?:-s|--squeeze-repeats)\\b",
          flags: "im",
          linePattern: "\\btr\\s+-",
          lineFlags: "i"
        }
      ],
      commonMistakes: [
        { pattern: "^\\s*#(?!!)\\s*(echo|printf)\\b", flags: "im", msg: "Your code looks <strong>commented out</strong>. Remove the <code class='w3-codespan'>#</code> at the start of the line." }
      ]
    }
  ]
};
