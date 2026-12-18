window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "conditions",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Use <code class='w3-codespan'>if</code> to print <code class='w3-codespan'>Grade A</code> when <code class='w3-codespan'>score</code> is 90 or more (<code class='w3-codespan'>-ge</code>)</li>" +
        "<li style='margin-top:8px'>Add an <code class='w3-codespan'>elif</code> that prints <code class='w3-codespan'>Grade B</code> when <code class='w3-codespan'>score</code> is 70 or more</li>" +
        "<li style='margin-top:8px'>Add an <code class='w3-codespan'>else</code> that prints <code class='w3-codespan'>Grade C</code>, and end the statement with <code class='w3-codespan'>fi</code></li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The script should print:<br><code class='w3-codespan'>Grade B</code></p>",
      starter:
        "#!/bin/bash\n" +
        "# The score to check\n" +
        "score=72\n" +
        "\n" +
        "# Write your Bash code below\n" +
        "\n",
      solution:
        "#!/bin/bash\n" +
        "# The score to check\n" +
        "score=72\n" +
        "\n" +
        "# Write your Bash code below\n" +
        "\n" +
        "if [ $score -ge 90 ]; then\n" +
        "  echo \"Grade A\"\n" +
        "elif [ $score -ge 70 ]; then\n" +
        "  echo \"Grade B\"\n" +
        "else\n" +
        "  echo \"Grade C\"\n" +
        "fi\n",
      expectedOutput: "Grade B",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "ifScore",
          label: "Check <strong>score</strong> against <strong>90</strong> with <strong>if</strong>",
          pattern: "^[^#\\n]*\\bif\\b(?=[^\\n]*\\bscore\\b)(?=[^\\n]*\\b(90|89)\\b)",
          flags: "im",
          linePattern: "\\bif\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "elifScore",
          label: "Check <strong>score</strong> against <strong>70</strong> with <strong>elif</strong>",
          pattern: "^[^#\\n]*\\belif\\b(?=[^\\n]*\\bscore\\b)(?=[^\\n]*\\b(70|69)\\b)",
          flags: "im",
          linePattern: "\\belif\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "elseBlock",
          label: "Add an <strong>else</strong> block",
          pattern: "^[^#\\n]*\\belse\\b",
          flags: "im",
          linePattern: "\\belse\\b",
          lineFlags: "i"
        }
      ],
      commonMistakes: [
        { pattern: "^\\s*#(?!!)\\s*(echo|printf)\\b", flags: "im", msg: "Your code looks <strong>commented out</strong>. Remove the <code class='w3-codespan'>#</code> at the start of the line." }
      ]
    }
  ]
};
