window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "branch",
      intro:
        "<p style='margin:0 0 8px'>You are on the <code class='w3-codespan'>main</code> branch. You want to add an image to the project without touching <code class='w3-codespan'>main</code>, so you work on a new branch called <code class='w3-codespan'>hello-world-images</code>.</p>" +
        "Write the Git commands for these steps, one per line:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Create a new branch called <code class='w3-codespan'>hello-world-images</code> with <code class='w3-codespan'>git branch</code></li>" +
        "<li style='margin-top:8px'>Switch to the <code class='w3-codespan'>hello-world-images</code> branch</li>" +
        "</ol>",
      starter:
        "# Write your Git commands below, one per line\n" +
        "\n",
      solution:
        "# Write your Git commands below, one per line\n" +
        "git branch hello-world-images\n" +
        "git checkout hello-world-images\n",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "createBranch",
          label: "Create the branch with <strong>git branch</strong>",
          pattern: "^[^#\\n]*\\bgit[^\\S\\n]+branch[^\\S\\n]+(?:\"hello-world-images\"|'hello-world-images'|hello-world-images)(?:[^\\S\\n]+(?:\"main\"|'main'|main))?[^\\S\\n]*$",
          flags: "m",
          linePattern: "\\bgit\\s+branch\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "switchBranch",
          label: "Switch to the branch with <strong>git checkout</strong> or <strong>git switch</strong>",
          pattern: "^[^#\\n]*\\bgit[^\\S\\n]+(checkout|switch)[^\\S\\n]+(-(?![bBcC][^\\S\\n])\\S+[^\\S\\n]+)*(?:\"hello-world-images\"|'hello-world-images'|hello-world-images)(?:[^\\S\\n]+--)?[^\\S\\n]*$",
          flags: "m",
          linePattern: "\\bgit\\s+(checkout|switch)\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "order",
          label: "Create the branch <strong>before</strong> you switch to it",
          pattern: "^[^#\\n]*\\bgit\\s+branch\\s+[\"']?hello-world-images\\b[\\s\\S]*^[^#\\n]*\\bgit\\s+(checkout|switch)\\s+(-(?![bBcC]\\s)\\S+\\s+)*[\"']?hello-world-images\\b",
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
