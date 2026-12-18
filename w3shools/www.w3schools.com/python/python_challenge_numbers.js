window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "numbers",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Create a variable <code class='w3-codespan'>x</code> and assign it the integer <strong>5</strong></li>" +
        "<li style='margin-top:8px'>Create a variable <code class='w3-codespan'>y</code> and assign it the float <strong>3.14</strong></li>" +
        "<li style='margin-top:8px'>Create a variable <code class='w3-codespan'>z</code> and assign it the complex number <strong>2+3j</strong></li>" +
        "<li style='margin-top:8px'>Print the type of each variable using <code class='w3-codespan'>type()</code></li>" +
        "</ol>",
      starter:
        "# Create an integer\n\n" +
        "# Create a float\n\n" +
        "# Create a complex number\n\n" +
        "# Print the types\n\n\n\n",
      solution:
        "# Create an integer\n" +
        "x = 5\n\n" +
        "# Create a float\n" +
        "y = 3.14\n\n" +
        "# Create a complex number\n" +
        "z = 2+3j\n\n" +
        "# Print the types\n" +
        "print(type(x))\n" +
        "print(type(y))\n" +
        "print(type(z))\n",
      requirements: [
        { type: "regex", id: "hasInt", label: "Create integer <code class=\"w3-codespan\">x = 5</code>", pattern: "^[^#\\n]*x\\s*=\\s*5\\s*$", flags: "m", linePattern: "x\\s*=\\s*5", lineFlags: "" },
        { type: "regex", id: "hasFloat", label: "Create float <code class=\"w3-codespan\">y = 3.14</code>", pattern: "^[^#\\n]*y\\s*=\\s*3\\.14\\s*$", flags: "m", linePattern: "y\\s*=\\s*3\\.14", lineFlags: "" },
        { type: "regex", id: "hasComplex", label: "Create complex <code class=\"w3-codespan\">z = 2+3j</code>", pattern: "^[^#\\n]*z\\s*=\\s*(?:2\\s*\\+\\s*3j|complex\\s*\\(\\s*2\\s*,\\s*3\\s*\\))", flags: "m", linePattern: "z\\s*=.*(?:j|complex\\s*\\()", lineFlags: "" },
        { type: "regex", id: "hasTypeX", label: "Print <code class=\"w3-codespan\">type(x)</code>", pattern: "^[^#\\n]*print\\s*\\(\\s*type\\s*\\(\\s*x\\s*\\)\\s*\\)", flags: "m", linePattern: "type\\s*\\(\\s*x\\s*\\)", lineFlags: "" },
        { type: "regex", id: "hasTypeY", label: "Print <code class=\"w3-codespan\">type(y)</code>", pattern: "^[^#\\n]*print\\s*\\(\\s*type\\s*\\(\\s*y\\s*\\)\\s*\\)", flags: "m", linePattern: "type\\s*\\(\\s*y\\s*\\)", lineFlags: "" },
        { type: "regex", id: "hasTypeZ", label: "Print <code class=\"w3-codespan\">type(z)</code>", pattern: "^[^#\\n]*print\\s*\\(\\s*type\\s*\\(\\s*z\\s*\\)\\s*\\)", flags: "m", linePattern: "type\\s*\\(\\s*z\\s*\\)", lineFlags: "" }
      ],
      commonMistakes: [
        { pattern: "^[^#\\n]*x\\s*=\\s*[\"']5[\"']", flags: "m", msg: "Assign <code class='w3-codespan'>5</code> as a number, not a string." },
        { pattern: "^\\s*#\\s*(print|import|\\w+\\s*=)", flags: "m", msg: "It looks like your code is <strong>commented out</strong>. Remove the <code class='w3-codespan'>#</code> at the start of the line." }
      ]
    }
  ]
};
