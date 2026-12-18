window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "output",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Print the text <strong>\"I am\"</strong> and the number <strong>25</strong> in one print statement</li>" +
        "</ol>",
      starter:
        "# Print \"I am\" and the number 25\n" +
        "\n",
      solution:
        "# Print \"I am\" and the number 25\n" +
        "print(\"I am\", 25)\n",
      requirements: [
        { type: "regex", id: "hasCombined", label: "Print <strong>\"I am\"</strong> and <strong>25</strong>", pattern: "^[^#\\n]*print\\s*\\(\\s*[\"']I am[\"']\\s*,\\s*25\\s*\\)", flags: "m", linePattern: "print\\s*\\(.*[\"']I am[\"'].*25", lineFlags: "" }
      ],
      commonMistakes: [
        { pattern: "^\\s*#\\s*(print|import|\\w+\\s*=)", flags: "m", msg: "It looks like your code is <strong>commented out</strong>. Remove the <code class='w3-codespan'>#</code> at the start of the line." }
      ]
    }
  ]
};
