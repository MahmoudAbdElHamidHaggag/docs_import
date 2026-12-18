window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "set_remote",
      intro:
        "<p style='margin:0 0 8px'>Your local repository has commits on the <code class='w3-codespan'>main</code> branch. You have created an empty remote repository at <code class='w3-codespan'>https://github.com/w3schools-test/hello-world.git</code> and want to connect the two.</p>" +
        "Write the Git commands for these steps, one per line:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Add the remote repository as <code class='w3-codespan'>origin</code> with <code class='w3-codespan'>git remote add</code>, using the URL above</li>" +
        "<li style='margin-top:8px'>Push the <code class='w3-codespan'>main</code> branch to <code class='w3-codespan'>origin</code> and set it as the upstream with <code class='w3-codespan'>-u</code></li>" +
        "</ol>",
      starter:
        "# Write your Git commands below, one per line\n" +
        "\n",
      solution:
        "# Write your Git commands below, one per line\n" +
        "git remote add origin https://github.com/w3schools-test/hello-world.git\n" +
        "git push -u origin main\n",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "addRemote",
          label: "Add the remote with <strong>git remote add origin</strong>",
          pattern: "^[^#\\n]*\\bgit[^\\S\\n]+remote[^\\S\\n]+(-v[^\\S\\n]+|--verbose[^\\S\\n]+)?add[^\\S\\n]+origin[^\\S\\n]+(?:\"https://github\\.com/w3schools-test/hello-world\\.git\"|'https://github\\.com/w3schools-test/hello-world\\.git'|https://github\\.com/w3schools-test/hello-world\\.git)[^\\S\\n]*$",
          flags: "m",
          linePattern: "\\bgit\\s+remote\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "pushUpstream",
          label: "Push <strong>main</strong> to origin with <strong>git push -u</strong>",
          pattern: "^[^#\\n]*\\bgit[^\\S\\n]+push[^\\S\\n]+((-u|--set-upstream)[^\\S\\n]+origin[^\\S\\n]+main(:main)?|origin[^\\S\\n]+main(:main)?[^\\S\\n]+(-u|--set-upstream))[^\\S\\n]*$",
          flags: "m",
          linePattern: "\\bgit\\s+push\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "order",
          label: "Add the remote <strong>before</strong> you push",
          pattern: "^[^#\\n]*\\bgit\\s+remote\\s+(-v\\s+|--verbose\\s+)?add\\s+origin\\b[\\s\\S]*^[^#\\n]*\\bgit\\s+push\\b",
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
