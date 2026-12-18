window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "strings",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Print the length of <code class='w3-codespan'>text</code> with <code class='w3-codespan'>${#text}</code></li>" +
        "<li style='margin-top:8px'>Print <code class='w3-codespan'>text</code> in upper case, using <code class='w3-codespan'>^^</code></li>" +
        "<li style='margin-top:8px'>Print <code class='w3-codespan'>text</code> with every <strong>cats</strong> replaced by <strong>dogs</strong>, using <code class='w3-codespan'>//</code></li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The script should print:<br><code class='w3-codespan'>14</code><br><code class='w3-codespan'>CATS LOVE CATS</code><br><code class='w3-codespan'>dogs love dogs</code></p>",
      starter:
        "#!/bin/bash\n" +
        "# A string to work with\n" +
        "text=\"cats love cats\"\n" +
        "\n" +
        "# Write your Bash code below\n" +
        "\n",
      solution:
        "#!/bin/bash\n" +
        "# A string to work with\n" +
        "text=\"cats love cats\"\n" +
        "\n" +
        "# Write your Bash code below\n" +
        "\n" +
        "echo ${#text}\n" +
        "echo ${text^^}\n" +
        "echo ${text//cats/dogs}\n",
      expectedOutput: "14\nCATS LOVE CATS\ndogs love dogs",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "length",
          label: "Get the length with <strong>${#text}</strong>",
          pattern: "^(?:[^#\\n]|\\$\\{#)*\\$\\{#text\\}",
          flags: "im",
          linePattern: "\\$\\{#text\\}",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "upper",
          label: "Make it upper case with <strong>${text^^}</strong>",
          pattern: "^(?:[^#\\n]|\\$\\{#)*\\$\\{text\\^\\^\\}",
          flags: "im",
          linePattern: "\\^\\^",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "replaceAll",
          label: "Replace every <strong>cats</strong> with <strong>${text//cats/dogs}</strong>",
          pattern: "^(?:[^#\\n]|\\$\\{#)*\\$\\{text//[\"']?cats[\"']?/[\"']?dogs[\"']?\\}",
          flags: "im",
          linePattern: "//",
          lineFlags: "i"
        }
      ],
      commonMistakes: [
        { pattern: "^\\s*#(?!!)\\s*(echo|printf)\\b", flags: "im", msg: "Your code looks <strong>commented out</strong>. Remove the <code class='w3-codespan'>#</code> at the start of the line." }
      ]
    }
  ]
};
