window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "arrays",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Create an array <code class='w3-codespan'>fruits</code> with the values <strong>apple</strong>, <strong>banana</strong> and <strong>cherry</strong></li>" +
        "<li style='margin-top:8px'>Change the second element (index <strong>1</strong>) to <strong>mango</strong></li>" +
        "<li style='margin-top:8px'>Print the first and the second element in one <code class='w3-codespan'>echo</code>, using <code class='w3-codespan'>${fruits[0]}</code> and <code class='w3-codespan'>${fruits[1]}</code></li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The script should print:<br><code class='w3-codespan'>apple mango</code></p>",
      starter:
        "#!/bin/bash\n" +
        "# Write your Bash code below\n" +
        "\n",
      solution:
        "#!/bin/bash\n" +
        "# Write your Bash code below\n" +
        "\n" +
        "fruits=(\"apple\" \"banana\" \"cherry\")\n" +
        "fruits[1]=\"mango\"\n" +
        "echo ${fruits[0]} ${fruits[1]}\n",
      expectedOutput: "apple mango",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "createArray",
          label: "Create the array <strong>fruits</strong>",
          pattern: "^[^#\\n]*\\bfruits=\\(\\s*(\\[0\\]=)?[\"']?apple[\"']?\\s+(\\[1\\]=)?[\"']?banana[\"']?\\s+(\\[2\\]=)?[\"']?cherry[\"']?\\s*\\)",
          flags: "im",
          linePattern: "\\bfruits=\\(",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "setMango",
          label: "Set <strong>fruits[1]</strong> to <strong>mango</strong>",
          pattern: "^[^#\\n]*\\bfruits\\[1\\]=[\"']?mango\\b",
          flags: "im",
          linePattern: "\\bfruits\\[1\\]=",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "echoTwo",
          label: "Print <strong>${fruits[0]}</strong> and <strong>${fruits[1]}</strong>",
          pattern: "^[^#\\n]*\\b(echo|printf)\\b(?=[^\\n]*\\$\\{fruits\\[0\\]\\})(?=[^\\n]*\\$\\{fruits\\[1\\]\\})",
          flags: "im",
          linePattern: "\\b(echo|printf)\\b",
          lineFlags: "i"
        }
      ],
      commonMistakes: [
        { pattern: "^\\s*#(?!!)\\s*(echo|printf)\\b", flags: "im", msg: "Your code looks <strong>commented out</strong>. Remove the <code class='w3-codespan'>#</code> at the start of the line." }
      ]
    }
  ]
};
