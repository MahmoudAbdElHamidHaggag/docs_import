window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "comments",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Add a single-line comment that says <strong>This is a comment</strong></li>" +
        "<li style='margin-top:8px'>Comment out the line <code class='w3-codespan'>print(\"This should not run\")</code> so it does not execute</li>" +
        "<li style='margin-top:8px'>Add a multiline comment (using triple quotes) that says <strong>This is<br>a multiline<br>comment</strong></li>" +
        "</ol>",
      starter:
        "# Write a single-line comment\n" +
        "\n" +
        "# Comment out this line so it does not run:\n" +
        "print(\"This should not run\")\n" +
        "\n" +
        "# Add a multiline comment\n" +
        "\n",
      solution:
        "# This is a comment\n" +
        "\n" +
        "# Comment out this line so it does not run:\n" +
        "#print(\"This should not run\")\n" +
        "\n" +
        "\"\"\"\n" +
        "This is\n" +
        "a multiline\n" +
        "comment\n" +
        "\"\"\"\n",
      requirements: [
        { type: "regex", id: "hasSingleComment", label: "Add a single-line comment: <strong>This is a comment</strong>", pattern: "^#\\s*This is a comment", flags: "m", linePattern: "#\\s*This is a comment", lineFlags: "" },
        { type: "regex", id: "hasCommentedOut", label: "Comment out <code class=\"w3-codespan\">print(\"This should not run\")</code>", pattern: "^\\s*#\\s*print\\s*\\(\\s*[\"']This should not run[\"']\\s*\\)", flags: "m", linePattern: "#\\s*print\\s*\\(\\s*[\"']This should not run[\"']\\s*\\)", lineFlags: "" },
        { type: "regex", id: "hasMultiline", label: "Add a multiline comment using triple quotes", pattern: "(\"\"\"|''')[\\s\\S]*?\\1", flags: "m", linePattern: "(\"\"\"|''')", lineFlags: "" }
      ],
      commonMistakes: [
        { pattern: "^[^#\\n]*print\\s*\\(\\s*[\"']This should not run[\"']\\s*\\)", flags: "m", msg: "The line <code class='w3-codespan'>print(\"This should not run\")</code> should be <strong>commented out</strong>. Add a <code class='w3-codespan'>#</code> at the start of the line." },
      ]
    }
  ]
};
