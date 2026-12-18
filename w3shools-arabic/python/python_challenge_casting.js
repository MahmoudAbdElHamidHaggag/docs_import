window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "casting",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Create a variable <code class='w3-codespan'>x</code> with the integer value <strong>1</strong></li>" +
        "<li style='margin-top:8px'>Convert <code class='w3-codespan'>x</code> to a float and store it in <code class='w3-codespan'>a</code></li>" +
        "<li style='margin-top:8px'>Convert <code class='w3-codespan'>x</code> to a string and store it in <code class='w3-codespan'>b</code></li>" +
        "<li style='margin-top:8px'>Print <code class='w3-codespan'>a</code> and <code class='w3-codespan'>b</code></li>" +
        "</ol>",
      starter:
        "# Create an integer\n\n" +
        "# Convert to float\n\n" +
        "# Convert to string\n\n" +
        "# Print values\n\n\n",
      solution:
        "# Create an integer\n" +
        "x = 1\n\n" +
        "# Convert to float\n" +
        "a = float(x)\n\n" +
        "# Convert to string\n" +
        "b = str(x)\n\n" +
        "# Print values\n" +
        "print(a)\n" +
        "print(b)\n",
      requirements: [
        { type: "regex", id: "hasInt", label: "Create <code class=\"w3-codespan\">x = 1</code>", pattern: "^[^#\\n]*x\\s*=\\s*1\\s*$", flags: "m", linePattern: "x\\s*=\\s*1", lineFlags: "" },
        { type: "regex", id: "hasFloat", label: "Convert to float: <code class=\"w3-codespan\">a = float(x)</code>", pattern: "^[^#\\n]*a\\s*=\\s*float\\s*\\(\\s*x\\s*\\)", flags: "m", linePattern: "a\\s*=\\s*float\\s*\\(", lineFlags: "" },
        { type: "regex", id: "hasStr", label: "Convert to string: <code class=\"w3-codespan\">b = str(x)</code>", pattern: "^[^#\\n]*b\\s*=\\s*str\\s*\\(\\s*x\\s*\\)", flags: "m", linePattern: "b\\s*=\\s*str\\s*\\(", lineFlags: "" },
        { type: "regex", id: "hasPrintA", label: "Print <code class=\"w3-codespan\">a</code>", pattern: "^[^#\\n]*print\\s*\\(\\s*a\\s*(?:\\)|,)", flags: "m", linePattern: "print\\s*\\(\\s*a\\s*[,)]", lineFlags: "" },
        { type: "regex", id: "hasPrintB", label: "Print <code class=\"w3-codespan\">b</code>", pattern: "^[^#\\n]*print\\s*\\([^)]*b\\s*\\)", flags: "m", linePattern: "print\\s*\\([^)]*b\\s*\\)", lineFlags: "" }
      ],
      commonMistakes: [
        { pattern: "^[^#\\n]*a\\s*=\\s*1\\.0", flags: "m", msg: "Use <code class='w3-codespan'>float(x)</code> to cast, not a literal <code class='w3-codespan'>1.0</code>." },
        { pattern: "^[^#\\n]*b\\s*=\\s*[\"']1[\"']", flags: "m", msg: "Use <code class='w3-codespan'>str(x)</code> to cast, not a literal string." },
        { pattern: "^\\s*#\\s*(print|import|\\w+\\s*=)", flags: "m", msg: "It looks like your code is <strong>commented out</strong>. Remove the <code class='w3-codespan'>#</code> at the start of the line." }
      ]
    }
  ]
};
