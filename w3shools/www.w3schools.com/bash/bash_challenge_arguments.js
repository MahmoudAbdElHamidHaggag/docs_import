window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "arguments",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Print <code class='w3-codespan'>First: </code> followed by the first argument (<code class='w3-codespan'>$1</code>)</li>" +
        "<li style='margin-top:8px'>Print <code class='w3-codespan'>Count: </code> followed by the number of arguments (<code class='w3-codespan'>$#</code>)</li>" +
        "<li style='margin-top:8px'>Use a <code class='w3-codespan'>for</code> loop over <code class='w3-codespan'>\"$@\"</code> to print <code class='w3-codespan'>Item: </code> followed by each argument</li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The script should print:<br><code class='w3-codespan'>First: red</code><br><code class='w3-codespan'>Count: 3</code><br><code class='w3-codespan'>Item: red</code><br><code class='w3-codespan'>Item: green</code><br><code class='w3-codespan'>Item: blue</code></p>",
      starter:
        "#!/bin/bash\n" +
        "# Set the script's arguments, as if it was run with: red green blue\n" +
        "set -- red green blue\n" +
        "\n" +
        "# Write your Bash code below\n" +
        "\n",
      solution:
        "#!/bin/bash\n" +
        "# Set the script's arguments, as if it was run with: red green blue\n" +
        "set -- red green blue\n" +
        "\n" +
        "# Write your Bash code below\n" +
        "\n" +
        "echo \"First: $1\"\n" +
        "echo \"Count: $#\"\n" +
        "for item in \"$@\"; do\n" +
        "  echo \"Item: $item\"\n" +
        "done\n",
      expectedOutput: "First: red\nCount: 3\nItem: red\nItem: green\nItem: blue",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "firstArg",
          label: "Use the first argument <strong>$1</strong>",
          pattern: "^[^#\\n]*\\$\\{?1\\b",
          flags: "im",
          linePattern: "\\$\\{?1\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "argCount",
          label: "Use the number of arguments <strong>$#</strong>",
          pattern: "^(?:[^#\\n]|\\$\\{?#)*\\$(#|\\{#\\})",
          flags: "im",
          linePattern: "\\$#",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "forAll",
          label: "Loop over <strong>\"$@\"</strong> with <strong>for</strong>",
          pattern: "^(?:[^#\\n]|\\$\\{?#)*\\bfor\\s+\\w+\\s+in\\s+[\"']?\\$\\{?@\\}?[\"']?(\\s|;|$)",
          flags: "im",
          linePattern: "\\bfor\\b",
          lineFlags: "i"
        }
      ],
      commonMistakes: [
        { pattern: "^\\s*#(?!!)\\s*(echo|printf)\\b", flags: "im", msg: "Your code looks <strong>commented out</strong>. Remove the <code class='w3-codespan'>#</code> at the start of the line." }
      ]
    }
  ]
};
