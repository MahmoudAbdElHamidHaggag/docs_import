window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "try_except",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Write a <code class='w3-codespan'>try</code> block that tries to print a variable <code class='w3-codespan'>x</code> (which is not defined)</li>" +
        "<li style='margin-top:8px'>Write an <code class='w3-codespan'>except</code> block that prints <strong>\"An error occurred\"</strong></li>" +
        "<li style='margin-top:8px'>Write a <code class='w3-codespan'>finally</code> block that prints <strong>\"Execution complete\"</strong></li>" +
        "</ol>",
      starter:
        "# Try to print x\n\n\n\n\n\n",
      solution:
        "try:\n" +
        "  print(x)\n" +
        "except:\n" +
        "  print(\"An error occurred\")\n" +
        "finally:\n" +
        "  print(\"Execution complete\")\n",
      requirements: [
        { type: "regex", id: "hasTry", label: "Write a <code class=\"w3-codespan\">try</code> block", pattern: "^[^#\\n]*try\\s*:", flags: "m", linePattern: "try\\s*:|^\\s+print\\s*\\(\\s*x\\s*\\)", lineFlags: "" },
        { type: "regex", id: "hasExcept", label: "Write an <code class=\"w3-codespan\">except</code> block that prints <strong>\"An error occurred\"</strong>", pattern: "^[^#\\n]*try\\s*:[\\s\\S]*^[^#\\n]*except[\\s\\S]*print\\s*\\(\\s*[\"']An error occurred[\"']\\s*\\)", flags: "m", linePattern: "except|print\\s*\\(\\s*[\"']An error occurred[\"']\\s*\\)", lineFlags: "" },
        { type: "regex", id: "hasFinally", label: "Write a <code class=\"w3-codespan\">finally</code> block that prints <strong>\"Execution complete\"</strong>", pattern: "^[^#\\n]*except[\\s\\S]*^[^#\\n]*finally\\s*:[\\s\\S]*print\\s*\\(\\s*[\"']Execution complete[\"']\\s*\\)", flags: "m", linePattern: "finally\\s*:|print\\s*\\(\\s*[\"']Execution complete[\"']\\s*\\)", lineFlags: "" }
      ],
      commonMistakes: [
        { pattern: "^[^#\\n]*catch\\s", flags: "m", msg: "Python uses <code class='w3-codespan'>except</code>, not <code class='w3-codespan'>catch</code>." },
        { pattern: "^\\s*#\\s*(print|import|\\w+\\s*=)", flags: "m", msg: "It looks like your code is <strong>commented out</strong>. Remove the <code class='w3-codespan'>#</code> at the start of the line." }
      ]
    }
  ]
};
