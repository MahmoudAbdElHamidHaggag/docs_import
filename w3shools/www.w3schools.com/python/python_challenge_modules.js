window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "modules",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Import the <code class='w3-codespan'>platform</code> module</li>" +
        "<li style='margin-top:8px'>Print the system platform using <code class='w3-codespan'>platform.system()</code></li>" +
        "</ol>",
      starter:
        "# Import the platform module\n\n" +
        "# Print the system platform\n\n",
      solution:
        "# Import the platform module\n" +
        "import platform\n\n" +
        "# Print the system platform\n" +
        "print(platform.system())\n",
      requirements: [
        { type: "regex", id: "hasImport", label: "Import the <code class=\"w3-codespan\">platform</code> module", pattern: "^[^#\\n]*import\\s+platform", flags: "m", linePattern: "import\\s+platform", lineFlags: "" },
        { type: "regex", id: "hasPrint", label: "Print <code class=\"w3-codespan\">platform.system()</code>", pattern: "^[^#\\n]*import\\s+platform[\\s\\S]*^[^#\\n]*print\\s*\\(\\s*platform\\.system\\s*\\(\\s*\\)\\s*\\)", flags: "m", linePattern: "print\\s*\\(\\s*platform\\.system\\s*\\(", lineFlags: "" }
      ],
      commonMistakes: [
        { pattern: "^[^#\\n]*from\\s+platform\\s+import", flags: "m", msg: "Import the whole module with <code class='w3-codespan'>import platform</code>." },
        { pattern: "^\\s*#\\s*(print|import|\\w+\\s*=)", flags: "m", msg: "It looks like your code is <strong>commented out</strong>. Remove the <code class='w3-codespan'>#</code> at the start of the line." }
      ]
    }
  ]
};
