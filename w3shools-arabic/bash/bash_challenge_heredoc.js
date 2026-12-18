window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "heredoc",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Start a here document with <code class='w3-codespan'>cat &lt;&lt; EOF</code></li>" +
        "<li style='margin-top:8px'>Write two lines in it: <code class='w3-codespan'>Hello, $name!</code> and <code class='w3-codespan'>Your files are ready.</code></li>" +
        "<li style='margin-top:8px'>End the here document with a line that has only <code class='w3-codespan'>EOF</code></li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The script should print:<br><code class='w3-codespan'>Hello, Emma!</code><br><code class='w3-codespan'>Your files are ready.</code></p>",
      starter:
        "#!/bin/bash\n" +
        "# A name to use\n" +
        "name=\"Emma\"\n" +
        "\n" +
        "# Write your Bash code below\n" +
        "\n",
      solution:
        "#!/bin/bash\n" +
        "# A name to use\n" +
        "name=\"Emma\"\n" +
        "\n" +
        "# Write your Bash code below\n" +
        "\n" +
        "cat << EOF\n" +
        "Hello, $name!\n" +
        "Your files are ready.\n" +
        "EOF\n",
      expectedOutput: "Hello, Emma!\nYour files are ready.",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "catHeredoc",
          label: "Start the here document with <strong>cat &lt;&lt; EOF</strong>",
          pattern: "^[^#\\n]*\\bcat\\s*<<-?\\s*EOF\\b",
          flags: "im",
          linePattern: "<<",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "useName",
          label: "Use <strong>$name</strong> in the text",
          pattern: "^[^#\\n]*\\$\\{?name\\b",
          flags: "im",
          linePattern: "\\$\\{?name\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "endEof",
          label: "End with a line that has only <strong>EOF</strong>",
          pattern: "^\\t*EOF\\r?$",
          flags: "im",
          linePattern: "^\\t*EOF\\r?$",
          lineFlags: "i"
        }
      ],
      commonMistakes: [
        { pattern: "^\\s*#(?!!)\\s*(echo|printf)\\b", flags: "im", msg: "Your code looks <strong>commented out</strong>. Remove the <code class='w3-codespan'>#</code> at the start of the line." }
      ]
    }
  ]
};
