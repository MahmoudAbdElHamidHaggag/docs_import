window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "clone",
      intro:
        "<p style='margin:0 0 8px'>You have forked the repository <code class='w3-codespan'>https://github.com/w3schools-test/w3schools-test.github.io.git</code>. Your fork is at <code class='w3-codespan'>https://github.com/my-user/w3schools-test.github.io.git</code>. You want a local copy where <code class='w3-codespan'>origin</code> is your fork and <code class='w3-codespan'>upstream</code> is the original.</p>" +
        "Write the Git commands for these steps, one per line:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Clone the original repository <code class='w3-codespan'>https://github.com/w3schools-test/w3schools-test.github.io.git</code> with <code class='w3-codespan'>git clone</code></li>" +
        "<li style='margin-top:8px'>Rename the remote <code class='w3-codespan'>origin</code> to <code class='w3-codespan'>upstream</code></li>" +
        "<li style='margin-top:8px'>Add your fork <code class='w3-codespan'>https://github.com/my-user/w3schools-test.github.io.git</code> as <code class='w3-codespan'>origin</code></li>" +
        "</ol>",
      starter:
        "# Write your Git commands below, one per line\n" +
        "\n",
      solution:
        "# Write your Git commands below, one per line\n" +
        "git clone https://github.com/w3schools-test/w3schools-test.github.io.git\n" +
        "cd w3schools-test.github.io\n" +
        "git remote rename origin upstream\n" +
        "git remote add origin https://github.com/my-user/w3schools-test.github.io.git\n",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "cloneRepo",
          label: "Clone the original with <strong>git clone</strong>",
          pattern: "^[^#\\n]*\\bgit[^\\S\\n]+clone[^\\S\\n]+(?:(?:-v|-q|--verbose|--quiet|(?:-o|--origin)[^\\S\\n]+origin)[^\\S\\n]+)*(?:\"https://github\\.com/w3schools-test/w3schools-test\\.github\\.io\\.git\"|'https://github\\.com/w3schools-test/w3schools-test\\.github\\.io\\.git'|https://github\\.com/w3schools-test/w3schools-test\\.github\\.io\\.git)(?:[^\\S\\n]+[^\\s#&]+)?[^\\S\\n]*(?:&&[^\\n]*)?$",
          flags: "m",
          linePattern: "\\bgit\\s+clone\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "renameOrigin",
          label: "Rename origin with <strong>git remote rename</strong>",
          pattern: "^[^#\\n]*\\bgit[^\\S\\n]+remote[^\\S\\n]+rename[^\\S\\n]+origin[^\\S\\n]+upstream[^\\S\\n]*$",
          flags: "m",
          linePattern: "\\bgit\\s+remote\\s+rename\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "addFork",
          label: "Add your fork with <strong>git remote add origin</strong>",
          pattern: "^[^#\\n]*\\bgit[^\\S\\n]+remote[^\\S\\n]+(-v[^\\S\\n]+|--verbose[^\\S\\n]+)?add[^\\S\\n]+origin[^\\S\\n]+(?:\"https://github\\.com/my-user/w3schools-test\\.github\\.io\\.git\"|'https://github\\.com/my-user/w3schools-test\\.github\\.io\\.git'|https://github\\.com/my-user/w3schools-test\\.github\\.io\\.git)[^\\S\\n]*$",
          flags: "m",
          linePattern: "\\bgit\\s+remote\\s+(-v\\s+|--verbose\\s+)?add\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "order",
          label: "Clone, <strong>then</strong> rename origin, <strong>then</strong> add your fork",
          pattern: "^[^#\\n]*\\bgit\\s+clone\\b[\\s\\S]*^[^#\\n]*\\bgit\\s+remote\\s+rename\\b[\\s\\S]*^[^#\\n]*\\bgit\\s+remote\\s+(-v\\s+|--verbose\\s+)?add\\b",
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
