window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "datetime",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Import the <code class='w3-codespan'>datetime</code> module</li>" +
        "<li style='margin-top:8px'>Store the current date and time in a variable called <code class='w3-codespan'>x</code></li>" +
        "<li style='margin-top:8px'>Print the year from <code class='w3-codespan'>x</code></li>" +
        "</ol>",
      starter:
        "# Import the datetime module\n\n" +
        "# Store the current date and time in x\n\n" +
        "# Print the year\n\n",
      solution:
        "# Import the datetime module\n" +
        "import datetime\n\n" +
        "# Store the current date and time in x\n" +
        "x = datetime.datetime.now()\n\n" +
        "# Print the year\n" +
        "print(x.year)\n",
      requirements: [
        { type: "regex", id: "hasImport", label: "Import the <code class=\"w3-codespan\">datetime</code> module", pattern: "^[^#\\n]*import\\s+datetime", flags: "m", linePattern: "import\\s+datetime", lineFlags: "" },
        { type: "regex", id: "hasNow", label: "Store current date/time in <code class=\"w3-codespan\">x</code>", pattern: "^[^#\\n]*import\\s+datetime[\\s\\S]*^[^#\\n]*x\\s*=\\s*datetime\\.datetime\\.now\\s*\\(\\)", flags: "m", linePattern: "x\\s*=.*\\.now\\s*\\(\\)", lineFlags: "" },
        { type: "regex", id: "hasYear", label: "Print the year from <code class=\"w3-codespan\">x</code>", pattern: "^[^#\\n]*x\\s*=.*\\.now\\s*\\(\\)[\\s\\S]*^[^#\\n]*print\\s*\\(\\s*(?:x\\.year|x\\.strftime\\s*\\([\"']%Y[\"']\\))\\s*\\)", flags: "m", linePattern: "print\\s*\\(\\s*(?:x\\.year|x\\.strftime\\s*\\([\"']%Y[\"']\\))", lineFlags: "" }
      ],
      commonMistakes: [
        { pattern: "^\\s*#\\s*(print|import|\\w+\\s*=)", flags: "m", msg: "It looks like your code is <strong>commented out</strong>. Remove the <code class='w3-codespan'>#</code> at the start of the line." }
      ]
    }
  ]
};
