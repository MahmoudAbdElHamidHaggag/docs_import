window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "json",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Import the <code class='w3-codespan'>json</code> module</li>" +
        "<li style='margin-top:8px'>Create a variable <code class='w3-codespan'>x</code> with this JSON string: <strong>'{\"name\": \"Emil\", \"age\": 30}'</strong></li>" +
        "<li style='margin-top:8px'>Convert the JSON string into a Python dictionary and store it in <code class='w3-codespan'>y</code></li>" +
        "<li style='margin-top:8px'>Print the age from <code class='w3-codespan'>y</code></li>" +
        "</ol>",
      starter:
        "# Import json\n\n" +
        "# Create a JSON string\n\n" +
        "# Parse the JSON string\n\n" +
        "# Print the age\n\n",
      solution:
        "# Import json\n" +
        "import json\n\n" +
        "# Create a JSON string\n" +
        "x = '{\"name\": \"Emil\", \"age\": 30}'\n\n" +
        "# Parse the JSON string\n" +
        "y = json.loads(x)\n\n" +
        "# Print the age\n" +
        "print(y[\"age\"])\n",
      requirements: [
        { type: "regex", id: "hasImport", label: "Import the <code class=\"w3-codespan\">json</code> module", pattern: "^[^#\\n]*import\\s+json", flags: "m", linePattern: "import\\s+json", lineFlags: "" },
        { type: "regex", id: "hasLoads", label: "Convert JSON string to dictionary", pattern: "^[^#\\n]*import\\s+json[\\s\\S]*^[^#\\n]*y\\s*=\\s*json\\.loads\\s*\\(\\s*x\\s*\\)", flags: "m", linePattern: "json\\.loads\\s*\\(", lineFlags: "" },
        { type: "regex", id: "hasPrint", label: "Print the age", pattern: "^[^#\\n]*json\\.loads\\s*\\([\\s\\S]*^[^#\\n]*print\\s*\\(.*[\"']age[\"']", flags: "m", linePattern: "print\\s*\\(.*[\"']age[\"']", lineFlags: "" }
      ],
      commonMistakes: [
        { pattern: "^[^#\\n]*json\\.load\\s*\\(", flags: "m", msg: "Use <code class='w3-codespan'>json.loads()</code> (with an 's') to parse a string." },
        { pattern: "^\\s*#\\s*(print|import|\\w+\\s*=)", flags: "m", msg: "It looks like your code is <strong>commented out</strong>. Remove the <code class='w3-codespan'>#</code> at the start of the line." }
      ]
    }
  ]
};
