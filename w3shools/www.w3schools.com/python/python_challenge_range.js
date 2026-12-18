window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "range",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Use a <code class='w3-codespan'>for</code> loop with <code class='w3-codespan'>range(6)</code> to print numbers 0 through 5</li>" +
        "<li style='margin-top:8px'>Use a <code class='w3-codespan'>for</code> loop with <code class='w3-codespan'>range()</code> to print numbers <strong>2</strong> through <strong>5</strong></li>" +
        "</ol>",
      starter:
        "# Print 0 through 5\n\n\n" +
        "# Print 2 through 5\n\n\n",
      solution:
        "# Print 0 through 5\n" +
        "for x in range(6):\n" +
        "  print(x)\n\n" +
        "# Print 2 through 5\n" +
        "for x in range(2, 6):\n" +
        "  print(x)\n",
      requirements: [
        { type: "regex", id: "hasRange6", label: "Use <code class=\"w3-codespan\">range(6)</code> in a for loop", pattern: "^[^#\\n]*for\\s+\\w+\\s+in\\s+range\\s*\\(\\s*6\\s*\\)\\s*:", flags: "m", linePattern: "for\\s+\\w+\\s+in\\s+range\\s*\\(\\s*6\\s*\\)|^\\s+print\\s*\\(\\w+\\)", lineFlags: "" },
        { type: "regex", id: "hasRange26", label: "Use <code class=\"w3-codespan\">range(2, 6)</code> in a for loop", pattern: "^[^#\\n]*for\\s+\\w+\\s+in\\s+range\\s*\\(\\s*2\\s*,\\s*6\\s*\\)\\s*:", flags: "m", linePattern: "for\\s+\\w+\\s+in\\s+range\\s*\\(\\s*2\\s*,\\s*6\\s*\\)|^\\s+print\\s*\\(\\w+\\)", lineFlags: "" }
      ],
      commonMistakes: [
        { pattern: "^[^#\\n]*range\\s*\\(\\s*5\\s*\\)", flags: "m", msg: "Use <code class='w3-codespan'>range(6)</code> to include 5. The stop value is exclusive." },
        { pattern: "^\\s*#\\s*(print|import|\\w+\\s*=)", flags: "m", msg: "It looks like your code is <strong>commented out</strong>. Remove the <code class='w3-codespan'>#</code> at the start of the line." }
      ]
    }
  ]
};
