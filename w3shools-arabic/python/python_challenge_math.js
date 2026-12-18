window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "math",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Print the lowest value of <strong>5</strong> and <strong>10</strong> using <code class='w3-codespan'>min()</code></li>" +
        "<li style='margin-top:8px'>Print the highest value of <strong>5</strong> and <strong>10</strong> using <code class='w3-codespan'>max()</code></li>" +
        "<li style='margin-top:8px'>Print the absolute value of <strong>-7.25</strong> using <code class='w3-codespan'>abs()</code></li>" +
        "<li style='margin-top:8px'>Print the value of <strong>4</strong> to the power of <strong>3</strong> using <code class='w3-codespan'>pow()</code></li>" +
        "</ol>",
      starter:
        "# Print the lowest value\n\n" +
        "# Print the highest value\n\n" +
        "# Print the absolute value\n\n" +
        "# Print 4 to the power of 3\n\n",
      solution:
        "# Print the lowest value\n" +
        "print(min(5, 10))\n\n" +
        "# Print the highest value\n" +
        "print(max(5, 10))\n\n" +
        "# Print the absolute value\n" +
        "print(abs(-7.25))\n\n" +
        "# Print 4 to the power of 3\n" +
        "print(pow(4, 3))\n",
      requirements: [
        { type: "regex", id: "hasMin", label: "Use <code class=\"w3-codespan\">min(5, 10)</code>", pattern: "^[^#\\n]*print\\s*\\(\\s*min\\s*\\(\\s*(?:5\\s*,\\s*10|10\\s*,\\s*5)\\s*\\)\\s*\\)", flags: "m", linePattern: "min\\s*\\(\\s*(?:5\\s*,\\s*10|10\\s*,\\s*5)", lineFlags: "" },
        { type: "regex", id: "hasMax", label: "Use <code class=\"w3-codespan\">max(5, 10)</code>", pattern: "^[^#\\n]*print\\s*\\(\\s*max\\s*\\(\\s*(?:5\\s*,\\s*10|10\\s*,\\s*5)\\s*\\)\\s*\\)", flags: "m", linePattern: "max\\s*\\(\\s*(?:5\\s*,\\s*10|10\\s*,\\s*5)", lineFlags: "" },
        { type: "regex", id: "hasAbs", label: "Use <code class=\"w3-codespan\">abs(-7.25)</code>", pattern: "^[^#\\n]*print\\s*\\(\\s*abs\\s*\\(\\s*-7\\.25\\s*\\)\\s*\\)", flags: "m", linePattern: "abs\\s*\\(\\s*-7\\.25", lineFlags: "" },
        { type: "regex", id: "hasPow", label: "Use <code class=\"w3-codespan\">pow(4, 3)</code>", pattern: "^[^#\\n]*print\\s*\\(\\s*pow\\s*\\(\\s*4\\s*,\\s*3\\s*\\)\\s*\\)", flags: "m", linePattern: "pow\\s*\\(\\s*4\\s*,\\s*3", lineFlags: "" }
      ],
      commonMistakes: [
        { pattern: "^[^#\\n]*import\\s+math", flags: "m", msg: "The <code class='w3-codespan'>min()</code>, <code class='w3-codespan'>max()</code>, <code class='w3-codespan'>abs()</code>, and <code class='w3-codespan'>pow()</code> functions are built-in. No import needed." },
        { pattern: "^\\s*#\\s*(print|import|\\w+\\s*=)", flags: "m", msg: "It looks like your code is <strong>commented out</strong>. Remove the <code class='w3-codespan'>#</code> at the start of the line." }
      ]
    }
  ]
};
