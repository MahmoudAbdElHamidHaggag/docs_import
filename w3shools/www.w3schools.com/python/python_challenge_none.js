window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "none",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Create a variable <code class='w3-codespan'>x</code> and assign it the value <code class='w3-codespan'>None</code></li>" +
        "<li style='margin-top:8px'>Use <code class='w3-codespan'>if</code> to check if <code class='w3-codespan'>x</code> is <code class='w3-codespan'>None</code>, and if so, print <strong>\"x is None\"</strong></li>" +
        "</ol>",
      starter:
        "# Assign None to x\n" +
        "\n" +
        "# Check if x is None\n" +
        "\n",
      solution:
        "# Assign None to x\n" +
        "x = None\n" +
        "\n" +
        "# Check if x is None\n" +
        "if x is None:\n" +
        "  print(\"x is None\")\n",
      requirements: [
        { type: "regex", id: "hasX", label: "Assign <code class=\"w3-codespan\">None</code> to <code class=\"w3-codespan\">x</code>", pattern: "^[^#\\n]*x\\s*=\\s*None\\b", flags: "m", linePattern: "x\\s*=\\s*None\\b", lineFlags: "" },
        { type: "regex", id: "hasIfNone", label: "Check <code class=\"w3-codespan\">if x is None</code> and print <strong>\"x is None\"</strong>", pattern: "^[^#\\n]*if\\s+x\\s+is\\s+None\\s*:[\\s\\S]*?print\\s*\\(\\s*[\"']x is None[\"']\\s*\\)", flags: "m", linePattern: "if\\s+x\\s+is\\s+None\\s*:|print\\s*\\(\\s*[\"']x is None[\"']\\s*\\)", lineFlags: "" }
      ],
      commonMistakes: [
        { pattern: "^[^#\\n]*if\\s+x\\s*==\\s*None", flags: "m", msg: "Use <code class='w3-codespan'>is</code> instead of <code class='w3-codespan'>==</code> when comparing to <code class='w3-codespan'>None</code>. The correct way is <code class='w3-codespan'>if x is None</code>." },
        { pattern: "^[^#\\n]*x\\s*=\\s*[\"']None[\"']", flags: "m", msg: "<code class='w3-codespan'>None</code> is a keyword, not a string. Use <code class='w3-codespan'>x = None</code> without quotes." },
        { pattern: "^\\s*#\\s*(print|import|\\w+\\s*=)", flags: "m", msg: "It looks like your code is <strong>commented out</strong>. Remove the <code class='w3-codespan'>#</code> at the start of the line." }
      ]
    }
  ]
};
