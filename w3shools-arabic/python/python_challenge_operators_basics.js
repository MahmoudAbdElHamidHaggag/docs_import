window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "operators_basics",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Create two variables <code class='w3-codespan'>a</code> = <strong>15</strong> and <code class='w3-codespan'>b</code> = <strong>4</strong></li>" +
        "<li style='margin-top:8px'>Print the result of <code class='w3-codespan'>a</code> <strong>modulus</strong> <code class='w3-codespan'>b</code> (the <code class='w3-codespan'>%</code> operator)</li>" +
        "<li style='margin-top:8px'>Print the result of <code class='w3-codespan'>a</code> <strong>floor division</strong> <code class='w3-codespan'>b</code> (the <code class='w3-codespan'>//</code> operator)</li>" +
        "<li style='margin-top:8px'>Print the result of <code class='w3-codespan'>a</code> <strong>to the power of</strong> <code class='w3-codespan'>b</code> (the <code class='w3-codespan'>**</code> operator)</li>" +
        "<li style='margin-top:8px'>Use an <strong>assignment operator</strong> to add <strong>10</strong> to <code class='w3-codespan'>a</code> (use <code class='w3-codespan'>+=</code>)</li>" +
        "</ol>",
      starter:
        "# Create variables\n" +
        "\n" +
        "# Print modulus\n" +
        "\n" +
        "# Print floor division\n" +
        "\n" +
        "# Print power\n" +
        "\n" +
        "# Add 10 to a\n" +
        "\n",
      solution:
        "# Create variables\n" +
        "a = 15\n" +
        "b = 4\n" +
        "\n" +
        "# Print modulus\n" +
        "print(a % b)\n" +
        "\n" +
        "# Print floor division\n" +
        "print(a // b)\n" +
        "\n" +
        "# Print power\n" +
        "print(a ** b)\n" +
        "\n" +
        "# Add 10 to a\n" +
        "a += 10\n",
      requirements: [
        { type: "regex", id: "hasA", label: "Create <code class=\"w3-codespan\">a = 15</code>", pattern: "^[^#\\n]*a\\s*=\\s*15\\b", flags: "m", linePattern: "a\\s*=\\s*15\\b", lineFlags: "" },
        { type: "regex", id: "hasB", label: "Create <code class=\"w3-codespan\">b = 4</code>", pattern: "^[^#\\n]*b\\s*=\\s*4\\b", flags: "m", linePattern: "b\\s*=\\s*4\\b", lineFlags: "" },
        { type: "regex", id: "hasMod", label: "Print modulus (<code class=\"w3-codespan\">a % b</code>)", pattern: "^[^#\\n]*print\\s*\\(\\s*a\\s*%\\s*b\\s*\\)", flags: "m", linePattern: "print\\s*\\(\\s*a\\s*%\\s*b\\s*\\)", lineFlags: "" },
        { type: "regex", id: "hasFloor", label: "Print floor division (<code class=\"w3-codespan\">a // b</code>)", pattern: "^[^#\\n]*print\\s*\\(\\s*a\\s*//\\s*b\\s*\\)", flags: "m", linePattern: "print\\s*\\(\\s*a\\s*//\\s*b\\s*\\)", lineFlags: "" },
        { type: "regex", id: "hasPow", label: "Print power (<code class=\"w3-codespan\">a ** b</code>)", pattern: "^[^#\\n]*print\\s*\\(\\s*a\\s*\\*\\*\\s*b\\s*\\)", flags: "m", linePattern: "print\\s*\\(\\s*a\\s*\\*\\*\\s*b\\s*\\)", lineFlags: "" },
        { type: "regex", id: "hasAddAssign", label: "Add 10 to <code class=\"w3-codespan\">a</code> using <code class=\"w3-codespan\">+=</code>", pattern: "^[^#\\n]*a\\s*\\+=\\s*10\\b", flags: "m", linePattern: "a\\s*\\+=\\s*10\\b", lineFlags: "" }
      ],
      commonMistakes: [
        { pattern: "^[^#\\n]*print\\s*\\(\\s*a\\s*/\\s*b\\s*\\)", flags: "m", msg: "Use <code class='w3-codespan'>//</code> for floor division, not <code class='w3-codespan'>/</code>." },
        { pattern: "^[^#\\n]*a\\s*=\\s*a\\s*\\+\\s*10", flags: "m", msg: "Use the assignment operator <code class='w3-codespan'>a += 10</code> instead of <code class='w3-codespan'>a = a + 10</code>." },
        { pattern: "^\\s*#\\s*(print|import|\\w+\\s*=)", flags: "m", msg: "It looks like your code is <strong>commented out</strong>. Remove the <code class='w3-codespan'>#</code> at the start of the line." }
      ]
    }
  ]
};
