window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "awk",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Use <code class='w3-codespan'>awk</code> with <code class='w3-codespan'>-F</code> to split <code class='w3-codespan'>sales.csv</code> on commas</li>" +
        "<li style='margin-top:8px'>Add up the second column (the quantity) with <code class='w3-codespan'>+=</code></li>" +
        "<li style='margin-top:8px'>Print the total in an <code class='w3-codespan'>END</code> block</li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The script should print:<br><code class='w3-codespan'>8</code></p>",
      starter:
        "#!/bin/bash\n" +
        "# A scratch folder with a file to work with\n" +
        "cd \"$(mktemp -d)\"\n" +
        "printf 'pen,3,2\\nbook,1,12\\ncup,4,5\\n' > sales.csv\n" +
        "\n" +
        "# Write your Bash code below\n" +
        "\n",
      solution:
        "#!/bin/bash\n" +
        "# A scratch folder with a file to work with\n" +
        "cd \"$(mktemp -d)\"\n" +
        "printf 'pen,3,2\\nbook,1,12\\ncup,4,5\\n' > sales.csv\n" +
        "\n" +
        "# Write your Bash code below\n" +
        "awk -F\",\" '{sum += $2} END {print sum}' sales.csv\n",
      expectedOutput: "8",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "awkComma",
          label: "Split on commas with <strong>awk -F</strong>",
          pattern: "^[^#\\n]*\\bawk\\b[^\\n]*?(?:\\s-F\\s*[\"']?,|\\bFS\\s*=\\s*[\"']?,)",
          flags: "im",
          linePattern: "\\bawk\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "awkSum",
          label: "Add up <strong>$2</strong> with <strong>+=</strong>",
          pattern: "^[^#\\n]*(?:\\+=\\s*\\$2\\b|=\\s*[A-Za-z_]\\w*\\s*\\+\\s*\\$2\\b|=\\s*\\$2\\s*\\+\\s*[A-Za-z_])",
          flags: "im",
          linePattern: "\\$2\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "awkEnd",
          label: "Print the total in an <strong>END</strong> block",
          pattern: "^[^#\\n]*\\bEND\\s*\\{\\s*(print|printf)\\b",
          flags: "im",
          linePattern: "\\bEND\\b",
          lineFlags: "i"
        }
      ],
      commonMistakes: [
        { pattern: "^\\s*#(?!!)\\s*(echo|printf)\\b", flags: "im", msg: "Your code looks <strong>commented out</strong>. Remove the <code class='w3-codespan'>#</code> at the start of the line." }
      ]
    }
  ]
};
