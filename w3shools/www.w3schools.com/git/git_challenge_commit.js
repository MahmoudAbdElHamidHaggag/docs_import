window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "commit",
      intro:
        "<p style='margin:0 0 8px'>You have created a new file, <code class='w3-codespan'>index.html</code>, in your repository.</p>" +
        "Write the Git commands for these steps, one per line:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Stage <code class='w3-codespan'>index.html</code> with <code class='w3-codespan'>git add</code></li>" +
        "<li style='margin-top:8px'>Commit it with the message <strong>First commit</strong></li>" +
        "</ol>",
      starter:
        "# Write your Git commands below, one per line\n" +
        "\n",
      solution:
        "# Write your Git commands below, one per line\n" +
        "git add index.html\n" +
        "git commit -m \"First commit\"\n",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "addFile",
          label: "Stage the file with <strong>git add</strong>",
          pattern: "^[^#\\n]*\\bgit[^\\S\\n]+add[^\\S\\n]+(\\S+[^\\S\\n]+)*[\"']?(\\./)?(index\\.html|\\.|-A|--all)[\"']?(\\s|$)",
          flags: "m",
          linePattern: "\\bgit\\s+add\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "commitMsg",
          label: "Commit with the message <strong>First commit</strong>",
          pattern: "^[^#\\n]*\\bgit[^\\S\\n]+commit[^\\S\\n]+(\\S+[^\\S\\n]+)*(-[a-zA-Z]*[m][^\\S\\n]*|--message[= ][^\\S\\n]*)([\"'])First commit\\3",
          flags: "m",
          linePattern: "\\bgit\\s+commit\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "order",
          label: "Stage <strong>before</strong> you commit",
          pattern: "^[^#\\n]*\\bgit\\s+add\\b[\\s\\S]*^[^#\\n]*\\bgit\\s+commit\\b",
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
