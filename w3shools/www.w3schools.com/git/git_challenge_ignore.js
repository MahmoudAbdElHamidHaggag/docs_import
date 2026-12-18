window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "ignore",
      intro:
        "<p style='margin:0 0 8px'>The file <code class='w3-codespan'>debug.log</code> was committed by mistake. Your <code class='w3-codespan'>.gitignore</code> file already contains the line <code class='w3-codespan'>*.log</code>, but Git still tracks <code class='w3-codespan'>debug.log</code> because it was committed before the rule was added.</p>" +
        "Write the Git commands for these steps, one per line:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Stop tracking <code class='w3-codespan'>debug.log</code> with <code class='w3-codespan'>git rm --cached</code>, so the file stays on your disk</li>" +
        "<li style='margin-top:8px'>Commit with the message <strong>Stop tracking debug.log</strong></li>" +
        "</ol>",
      starter:
        "# Write your Git commands below, one per line\n" +
        "\n",
      solution:
        "# Write your Git commands below, one per line\n" +
        "git rm --cached debug.log\n" +
        "git commit -m \"Stop tracking debug.log\"\n",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "rmCached",
          label: "Stop tracking the file with <strong>git rm --cached debug.log</strong>",
          pattern: "^[^#\\n]*\\bgit[^\\S\\n]+rm\\b(?=[^\\n]*[^\\S\\n]--cached?(\\s|$))(?=[^\\n]*[^\\S\\n]debug\\.log(\\s|$))",
          flags: "m",
          linePattern: "\\bgit\\s+rm\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "commitMsg",
          label: "Commit with the message <strong>Stop tracking debug.log</strong>",
          pattern: "^[^#\\n]*\\bgit[^\\S\\n]+commit[^\\S\\n]+(\\S+[^\\S\\n]+)*(-[a-zA-Z]*[m][^\\S\\n]*|--message[= ][^\\S\\n]*)([\"'])Stop tracking debug\\.log\\3",
          flags: "m",
          linePattern: "\\bgit\\s+commit\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "order",
          label: "Remove from the index <strong>before</strong> you commit",
          pattern: "^[^#\\n]*\\bgit\\s+rm\\b[\\s\\S]*^[^#\\n]*\\bgit\\s+commit\\b",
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
