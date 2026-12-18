window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "push",
      intro:
        "<p style='margin:0 0 8px'>You are on the <code class='w3-codespan'>main</code> branch and have edited <code class='w3-codespan'>README.md</code>. The remote repository is already set up as <code class='w3-codespan'>origin</code>.</p>" +
        "Write the Git commands for these steps, one per line:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Stage <code class='w3-codespan'>README.md</code> with <code class='w3-codespan'>git add</code></li>" +
        "<li style='margin-top:8px'>Commit it with the message <strong>Updated readme</strong></li>" +
        "<li style='margin-top:8px'>Push your commit to <code class='w3-codespan'>origin</code> with <code class='w3-codespan'>git push</code></li>" +
        "</ol>",
      starter:
        "# Write your Git commands below, one per line\n" +
        "\n",
      solution:
        "# Write your Git commands below, one per line\n" +
        "git add README.md\n" +
        "git commit -m \"Updated readme\"\n" +
        "git push origin\n",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "addFile",
          label: "Stage the file with <strong>git add</strong>",
          pattern: "^[^#\\n]*\\bgit[^\\S\\n]+add[^\\S\\n]+(\\S+[^\\S\\n]+)*[\"']?(\\./)?(README\\.md|\\.|-A|--all)[\"']?(\\s|$)",
          flags: "m",
          linePattern: "\\bgit\\s+add\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "commitMsg",
          label: "Commit with the message <strong>Updated readme</strong>",
          pattern: "^[^#\\n]*\\bgit[^\\S\\n]+commit[^\\S\\n]+(\\S+[^\\S\\n]+)*(-[a-zA-Z]*[m][^\\S\\n]*|--message[= ][^\\S\\n]*)([\"'])Updated readme\\3",
          flags: "m",
          linePattern: "\\bgit\\s+commit\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "pushOrigin",
          label: "Push to origin with <strong>git push</strong>",
          pattern: "^[^#\\n]*\\bgit[^\\S\\n]+push(?:[^\\S\\n]+(?:-u|-v|--set-upstream|--verbose))*(?:[^\\S\\n]+origin(?:[^\\S\\n]+(?:main|HEAD)(?::main)?)?)?(?:[^\\S\\n]+(?:-u|-v|--set-upstream|--verbose))*[^\\S\\n]*$",
          flags: "m",
          linePattern: "\\bgit\\s+push\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "order",
          label: "Stage, <strong>then</strong> commit, <strong>then</strong> push",
          pattern: "^[^#\\n]*\\bgit\\s+add\\b[\\s\\S]*^[^#\\n]*\\bgit\\s+commit\\b[\\s\\S]*^[^#\\n]*\\bgit\\s+push\\b",
          flags: "m"
        }
      ],
      commonMistakes: [
        { pattern: "^\\s*#+\\s*git\\s+[a-z]", flags: "m", msg: "A line that starts with <code class='w3-codespan'>#</code> is a comment. Remove the <code class='w3-codespan'>#</code> to run the command." },
        { pattern: "^\\s*(add|commit|push|pull|branch|merge|checkout|switch|stash|tag|reset|revert|rebase|clone|fetch|init|status|log)\\b", flags: "im", msg: "Git commands start with <code class='w3-codespan'>git</code>, for example <code class='w3-codespan'>git add</code>." }
      ]
    }
  ]
};
