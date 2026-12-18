window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "functions_basics",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Create a function called <code class='w3-codespan'>greet</code></li>" +
        "<li style='margin-top:8px'>Add a parameter called <code class='w3-codespan'>name</code> to the function</li>" +
        "<li style='margin-top:8px'>Inside the function, print <strong>\"Hello, \"</strong> followed by the <code class='w3-codespan'>name</code> parameter</li>" +
        "<li style='margin-top:8px'>Call the function with the argument <strong>\"Emil\"</strong></li>" +
        "</ol>",
      starter:
        "# Create the greet function\n" +
        "\n" +
        "\n" +
        "# Call greet\n" +
        "\n",
      solution:
        "# Create the greet function\n" +
        "def greet(name):\n" +
        "  print(\"Hello, \" + name)\n" +
        "\n" +
        "# Call greet\n" +
        "greet(\"Emil\")\n",
      requirements: [
        { type: "regex", id: "hasGreet", label: "Create function <code class=\"w3-codespan\">greet</code>", pattern: "^[^#\\n]*def\\s+greet\\s*\\(", flags: "m", linePattern: "def\\s+greet\\s*\\(", lineFlags: "" },
        { type: "regex", id: "hasParam", label: "Add parameter <code class=\"w3-codespan\">name</code>", pattern: "^[^#\\n]*def\\s+greet\\s*\\(\\s*name\\s*\\)\\s*:", flags: "m", linePattern: "def\\s+greet\\s*\\(\\s*name\\s*\\)", lineFlags: "" },
        { type: "regex", id: "hasPrint", label: "Print <strong>\"Hello, \"</strong> + <code class=\"w3-codespan\">name</code>", pattern: "^[^#\\n]*def\\s+greet\\s*\\(\\s*name\\s*\\)\\s*:[\\s\\S]*?print\\s*\\(", flags: "m", linePattern: "print\\s*\\(.*[\"']Hello,\\s", lineFlags: "" },
        { type: "regex", id: "hasCallGreet", label: "Call <code class=\"w3-codespan\">greet(\"Emil\")</code>", pattern: "^[^#\\n]*def\\s+greet[\\s\\S]*^[^#\\n]*greet\\s*\\(\\s*[\"']Emil[\"']\\s*\\)", flags: "m", linePattern: "greet\\s*\\(\\s*[\"']Emil[\"']\\s*\\)", lineFlags: "" }
      ],
      commonMistakes: [
        { pattern: "^[^#\\n]*greet\\s*\\(\\s*[\"']Emil[\"'][\\s\\S]*^[^#\\n]*def\\s+greet", flags: "m", msg: "Define the function <strong>before</strong> calling it. Move <code class='w3-codespan'>def greet</code> above the call." },
        { pattern: "^\\s*#\\s*(print|import|def|\\w+\\s*=)", flags: "m", msg: "It looks like your code is <strong>commented out</strong>. Remove the <code class='w3-codespan'>#</code> at the start of the line." }
      ]
    }
  ]
};
