window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "merge",
      intro:
        "<p style='margin:0 0 8px'>You are on the <code class='w3-codespan'>emergency-fix</code> branch, where you have committed a fix to <code class='w3-codespan'>index.html</code>. Now the fix should go into <code class='w3-codespan'>main</code>.</p>" +
        "Write the Git commands for these steps, one per line:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Switch to the <code class='w3-codespan'>main</code> branch</li>" +
        "<li style='margin-top:8px'>Merge the <code class='w3-codespan'>emergency-fix</code> branch into <code class='w3-codespan'>main</code></li>" +
        "<li style='margin-top:8px'>Delete the <code class='w3-codespan'>emergency-fix</code> branch with <code class='w3-codespan'>git branch -d</code></li>" +
        "</ol>",
      starter:
        "# Write your Git commands below, one per line\n" +
        "\n",
      solution:
        "# Write your Git commands below, one per line\n" +
        "git checkout main\n" +
        "git merge emergency-fix\n" +
        "git branch -d emergency-fix\n",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "switchMain",
          label: "Switch to <strong>main</strong> with <strong>git checkout</strong> or <strong>git switch</strong>",
          pattern: "^[^#\\n]*\\bgit[^\\S\\n]+(checkout|switch)[^\\S\\n]+(-(?![bBcC][^\\S\\n])\\S+[^\\S\\n]+)*main[^\\S\\n]*$",
          flags: "m",
          linePattern: "\\bgit\\s+(checkout|switch)\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "mergeFix",
          label: "Merge the branch with <strong>git merge</strong>",
          pattern: "^[^#\\n]*\\bgit[^\\S\\n]+merge(?:[^\\S\\n]+(?:--?(?:no-ff|ff|ff-only|no-edit|verbose|quiet|stat|v|q)|(?:-m|--message)(?:[^\\S\\n]*|=)(?:\"[^\"\\n]*\"|'[^'\\n]*')))*[^\\S\\n]+(?:\"emergency-fix\"|'emergency-fix'|emergency-fix)(?:[^\\S\\n]+(?:-m|--message)(?:[^\\S\\n]*|=)(?:\"[^\"\\n]*\"|'[^'\\n]*'))?[^\\S\\n]*$",
          flags: "m",
          linePattern: "\\bgit\\s+merge\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "deleteFix",
          label: "Delete the branch with <strong>git branch -d</strong>",
          pattern: "^[^#\\n]*\\bgit[^\\S\\n]+branch[^\\S\\n]+(-d|--delete)[^\\S\\n]+(?:\"emergency-fix\"|'emergency-fix'|emergency-fix)[^\\S\\n]*$",
          flags: "m",
          linePattern: "\\bgit\\s+branch\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "order",
          label: "Switch to main, <strong>then</strong> merge, <strong>then</strong> delete the branch",
          pattern: "^[^#\\n]*\\bgit\\s+(checkout|switch)\\s+(-(?![bBcC]\\s)\\S+\\s+)*[\"']?main\\b[\\s\\S]*^[^#\\n]*\\bgit\\s+merge\\s[^\\n]*emergency-fix[\\s\\S]*^[^#\\n]*\\bgit\\s+branch\\s+(-d|--delete)\\s[^\\n]*emergency-fix",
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
