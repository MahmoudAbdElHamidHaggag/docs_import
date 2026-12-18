window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "match",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Create a variable <code class='w3-codespan'>day</code> with the value <strong>3</strong></li>" +
        "<li style='margin-top:8px'>Use a <code class='w3-codespan'>match</code> statement to check the value of <code class='w3-codespan'>day</code></li>" +
        "<li style='margin-top:8px'>Add a <code class='w3-codespan'>case 3</code> that prints <strong>\"Wednesday\"</strong></li>" +
        "<li style='margin-top:8px'>Add a wildcard <code class='w3-codespan'>case _</code> that prints <strong>\"Other day\"</strong></li>" +
        "</ol>",
      starter:
        "# Create variable day\n\n" +
        "# Use match statement\n\n\n\n\n",
      solution:
        "# Create variable day\n" +
        "day = 3\n\n" +
        "# Use match statement\n" +
        "match day:\n" +
        "  case 3:\n" +
        "    print(\"Wednesday\")\n" +
        "  case _:\n" +
        "    print(\"Other day\")\n",
      requirements: [
        { type: "regex", id: "hasDay", label: "Create <code class=\"w3-codespan\">day</code> with value <strong>3</strong>", pattern: "^[^#\\n]*day\\s*=\\s*3\\b", flags: "m", linePattern: "day\\s*=\\s*3\\b", lineFlags: "" },
        { type: "regex", id: "hasMatch", label: "Use <code class=\"w3-codespan\">match day:</code>", pattern: "^[^#\\n]*day\\s*=\\s*3[\\s\\S]*^[^#\\n]*match\\s+day\\s*:", flags: "m", linePattern: "match\\s+day\\s*:", lineFlags: "" },
        { type: "regex", id: "hasCase3", label: "Add <code class=\"w3-codespan\">case 3</code> that prints <strong>\"Wednesday\"</strong>", pattern: "^[^#\\n]*match\\s+day\\s*:[\\s\\S]*^[^#\\n]*case\\s+3\\s*:[\\s\\S]*^[^#\\n]*print\\s*\\(\\s*[\"']Wednesday[\"']\\s*\\)", flags: "m", linePattern: "case\\s+3\\s*:|print\\s*\\(\\s*[\"']Wednesday[\"']\\s*\\)", lineFlags: "" },
        { type: "regex", id: "hasWild", label: "Add wildcard <code class=\"w3-codespan\">case _</code> that prints <strong>\"Other day\"</strong>", pattern: "^[^#\\n]*match\\s+day\\s*:[\\s\\S]*^[^#\\n]*case\\s+_\\s*:[\\s\\S]*^[^#\\n]*print\\s*\\(\\s*[\"']Other day[\"']\\s*\\)", flags: "m", linePattern: "case\\s+_\\s*:|print\\s*\\(\\s*[\"']Other day[\"']\\s*\\)", lineFlags: "" }
      ],
      commonMistakes: [
        { pattern: "^[^#\\n]*switch\\s", flags: "m", msg: "Python uses <code class='w3-codespan'>match</code>, not <code class='w3-codespan'>switch</code>." },
        { pattern: "^[^#\\n]*default\\s*:", flags: "m", msg: "Use <code class='w3-codespan'>case _:</code> for the wildcard/default case." },
        { pattern: "^\\s*#\\s*(print|import|\\w+\\s*=)", flags: "m", msg: "It looks like your code is <strong>commented out</strong>. Remove the <code class='w3-codespan'>#</code> at the start of the line." }
      ]
    }
  ]
};
