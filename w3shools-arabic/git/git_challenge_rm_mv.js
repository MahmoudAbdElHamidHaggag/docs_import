window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "rm_mv",
      intro:
        "<p style='margin:0 0 8px'>Your project has a file <code class='w3-codespan'>notes.txt</code> that you no longer need, and a file <code class='w3-codespan'>style.css</code> that belongs in the existing <code class='w3-codespan'>css</code> folder.</p>" +
        "Write the Git commands for these steps, one per line:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Remove <code class='w3-codespan'>notes.txt</code> with <code class='w3-codespan'>git rm</code></li>" +
        "<li style='margin-top:8px'>Move <code class='w3-codespan'>style.css</code> to <code class='w3-codespan'>css/style.css</code> with <code class='w3-codespan'>git mv</code></li>" +
        "<li style='margin-top:8px'>Commit with the message <strong>Clean up files</strong></li>" +
        "</ol>",
      starter:
        "# Write your Git commands below, one per line\n" +
        "\n",
      solution:
        "# Write your Git commands below, one per line\n" +
        "git rm notes.txt\n" +
        "git mv style.css css/style.css\n" +
        "git commit -m \"Clean up files\"\n",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "rmFile",
          label: "Remove the file with <strong>git rm</strong>",
          pattern: "^[^#\\n]*\\bgit[^\\S\\n]+rm[^\\S\\n]+(?:(?:-[fqr]+|--force|--quiet)[^\\S\\n]+)*(?:--[^\\S\\n]+)?notes\\.txt[^\\S\\n]*$",
          flags: "m",
          linePattern: "\\bgit[^\\S\\n]+rm\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "mvFile",
          label: "Move the file with <strong>git mv</strong>",
          pattern: "^[^#\\n]*\\bgit[^\\S\\n]+mv[^\\S\\n]+(?:(?:-[fkv]+|--force|--verbose)[^\\S\\n]+)*(?:--[^\\S\\n]+)?(?:\\./)?style\\.css[^\\S\\n]+(?:\\./)?css(?:/style\\.css|/)?[^\\S\\n]*$",
          flags: "m",
          linePattern: "\\bgit[^\\S\\n]+mv\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "commitMsg",
          label: "Commit with the message <strong>Clean up files</strong>",
          pattern: "^[^#\\n]*\\bgit[^\\S\\n]+commit[^\\S\\n]+(\\S+[^\\S\\n]+)*(-[a-zA-Z]*[m][^\\S\\n]*|--message[= ][^\\S\\n]*)([\"'])Clean up files\\3",
          flags: "m",
          linePattern: "\\bgit[^\\S\\n]+commit\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "order",
          label: "Remove and move <strong>before</strong> you commit",
          pattern: "^(?=[\\s\\S]*^[^#\\n]*\\bgit[^\\S\\n]+rm\\b[\\s\\S]*^[^#\\n]*\\bgit[^\\S\\n]+commit\\b)(?=[\\s\\S]*^[^#\\n]*\\bgit[^\\S\\n]+mv\\b[\\s\\S]*^[^#\\n]*\\bgit[^\\S\\n]+commit\\b)",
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
