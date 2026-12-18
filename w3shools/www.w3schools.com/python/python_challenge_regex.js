window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "regex",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Import the <code class='w3-codespan'>re</code> module</li>" +
        "<li style='margin-top:8px'>Create a variable <code class='w3-codespan'>txt</code> with the value <strong>\"The rain in Spain\"</strong></li>" +
        "<li style='margin-top:8px'>Search for <strong>\"Spain\"</strong> in <code class='w3-codespan'>txt</code> and store the result in <code class='w3-codespan'>x</code></li>" +
        "<li style='margin-top:8px'>Print the position (span) of the match</li>" +
        "</ol>",
      starter:
        "# Import re\n\n" +
        "# Create a string\n\n" +
        "# Search for \"Spain\"\n\n" +
        "# Print the span\n\n",
      solution:
        "# Import re\n" +
        "import re\n\n" +
        "# Create a string\n" +
        "txt = \"The rain in Spain\"\n\n" +
        "# Search for \"Spain\"\n" +
        "x = re.search(\"Spain\", txt)\n\n" +
        "# Print the span\n" +
        "print(x.span())\n",
      requirements: [
        { type: "regex", id: "hasImport", label: "Import the <code class=\"w3-codespan\">re</code> module", pattern: "^[^#\\n]*import\\s+re\\b", flags: "m", linePattern: "import\\s+re\\b", lineFlags: "" },
        { type: "regex", id: "hasTxt", label: "Create <code class=\"w3-codespan\">txt</code> with <strong>\"The rain in Spain\"</strong>", pattern: "^[^#\\n]*import\\s+re[\\s\\S]*^[^#\\n]*txt\\s*=\\s*[\"']The rain in Spain[\"']", flags: "m", linePattern: "txt\\s*=", lineFlags: "" },
        { type: "regex", id: "hasSearch", label: "Use <code class=\"w3-codespan\">re.search()</code>", pattern: "^[^#\\n]*txt\\s*=[\\s\\S]*^[^#\\n]*re\\.search\\s*\\(", flags: "m", linePattern: "re\\.search\\s*\\(", lineFlags: "" },
        { type: "regex", id: "hasSpan", label: "Print <code class=\"w3-codespan\">x.span()</code>", pattern: "^[^#\\n]*re\\.search\\s*\\([\\s\\S]*^[^#\\n]*print\\s*\\(.*\\.span\\s*\\(\\)", flags: "m", linePattern: "\\.span\\s*\\(\\)", lineFlags: "" }
      ],
      commonMistakes: [
        { pattern: "^[^#\\n]*re\\.find\\s*\\(", flags: "m", msg: "Use <code class='w3-codespan'>re.search()</code>, not <code class='w3-codespan'>re.find()</code>." },
        { pattern: "^[^#\\n]*re\\.findall\\s*\\(", flags: "m", msg: "<code class='w3-codespan'>re.findall()</code> returns a list of strings, not a match object. Use <code class='w3-codespan'>re.search()</code> to get a match object with <code class='w3-codespan'>.span()</code>." },
        { pattern: "^\\s*#\\s*(print|import|\\w+\\s*=)", flags: "m", msg: "It looks like your code is <strong>commented out</strong>. Remove the <code class='w3-codespan'>#</code> at the start of the line." }
      ]
    }
  ]
};
