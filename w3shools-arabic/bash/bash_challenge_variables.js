window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "variables",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Create a variable <code class='w3-codespan'>name</code> with the value <strong>Emma</strong></li>" +
        "<li style='margin-top:8px'>Create a variable <code class='w3-codespan'>age</code> with the value <strong>30</strong></li>" +
        "<li style='margin-top:8px'>Print <code class='w3-codespan'>Emma is 30 years old</code> with <code class='w3-codespan'>echo</code>, using both variables</li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The script should print:<br><code class='w3-codespan'>Emma is 30 years old</code></p>",
      starter:
        "#!/bin/bash\n" +
        "# Write your Bash code below\n" +
        "\n",
      solution:
        "#!/bin/bash\n" +
        "# Write your Bash code below\n" +
        "name=\"Emma\"\n" +
        "age=30\n" +
        "echo \"$name is $age years old\"\n",
      expectedOutput: "Emma is 30 years old",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "nameVar",
          label: "Create the variable <strong>name</strong>",
          pattern: "^[^#\\n]*\\bname=[\"']?Emma[\"']?(\\s|;|$)",
          flags: "im",
          linePattern: "\\bname=",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "ageVar",
          label: "Create the variable <strong>age</strong>",
          pattern: "^[^#\\n]*\\bage=[\"']?30[\"']?(\\s|;|$)",
          flags: "im",
          linePattern: "\\bage=",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "echoVars",
          label: "Print with <strong>echo</strong> using <strong>$name</strong> and <strong>$age</strong>",
          pattern: "^[^#\\n]*\\becho\\b(?=[^\\n]*\\$\\{?name\\b)(?=[^\\n]*\\$\\{?age\\b)",
          flags: "im",
          linePattern: "\\becho\\b",
          lineFlags: "i"
        }
      ],
      commonMistakes: [
        { pattern: "^\\s*#(?!!)\\s*(echo|printf)\\b", flags: "im", msg: "Your code looks <strong>commented out</strong>. Remove the <code class='w3-codespan'>#</code> at the start of the line." }
      ]
    }
  ]
};
