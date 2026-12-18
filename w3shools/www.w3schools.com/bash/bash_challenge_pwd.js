window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "pwd",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Move into the <code class='w3-codespan'>shop/orders</code> folder with <code class='w3-codespan'>cd</code></li>" +
        "<li style='margin-top:8px'>Print the name of the current folder with <code class='w3-codespan'>pwd</code>. The full path is random here, so print only its last part: <code class='w3-codespan'>basename \"$(pwd)\"</code></li>" +
        "<li style='margin-top:8px'>Go up one level with <code class='w3-codespan'>cd ..</code> and print the folder name again the same way, with <code class='w3-codespan'>pwd</code></li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The script should print:<br><code class='w3-codespan'>orders</code><br><code class='w3-codespan'>shop</code></p>",
      starter:
        "#!/bin/bash\n" +
        "# A scratch folder with files to work with\n" +
        "cd \"$(mktemp -d)\"\n" +
        "mkdir -p shop/orders\n" +
        "\n" +
        "# Write your Bash code below\n" +
        "\n",
      solution:
        "#!/bin/bash\n" +
        "# A scratch folder with files to work with\n" +
        "cd \"$(mktemp -d)\"\n" +
        "mkdir -p shop/orders\n" +
        "\n" +
        "# Write your Bash code below\n" +
        "cd shop/orders\n" +
        "basename \"$(pwd)\"\n" +
        "cd ..\n" +
        "basename \"$(pwd)\"\n",
      expectedOutput: "orders\nshop",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "cdInto",
          label: "Move into the folder with <strong>cd</strong>",
          pattern: "^[^#\\n]*\\bcd\\s+[\"']?(\\./)?(shop/)?orders/?[\"']?(?=\\s|;|&|\\||$)",
          flags: "im",
          linePattern: "\\bcd\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "pwdName",
          label: "Print the folder name with <strong>pwd</strong>",
          pattern: "^[^#\\n]*(?<![$\\w{])pwd\\b",
          flags: "im",
          linePattern: "\\bpwd\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "cdUpPwd",
          label: "Go up with <strong>cd ..</strong> and use <strong>pwd</strong> again",
          pattern: "^[^#\\n]*\\bcd\\s+[\"']?\\.\\./?[\"']?(?=\\s|;|&|\\||$)(?:[^\\n]*\\n)*?[^#\\n]*(?<![$\\w{])pwd\\b",
          flags: "im",
          linePattern: "\\bcd\\s+[\"']?\\.\\.",
          lineFlags: "i"
        }
      ],
      commonMistakes: [
        { pattern: "^\\s*#(?!!)\\s*(echo|printf)\\b", flags: "im", msg: "Your code looks <strong>commented out</strong>. Remove the <code class='w3-codespan'>#</code> at the start of the line." }
      ]
    }
  ]
};
