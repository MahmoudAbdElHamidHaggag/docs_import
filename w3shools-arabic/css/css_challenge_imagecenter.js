window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "imagecenter_two_methods",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Center the first image using margin: set <code class='w3-codespan'>.margin-center</code> display to <strong>block</strong> and margin to <strong>0 auto</strong></li>" +
        "<li style='margin-top:8px'>Add a <code class='w3-codespan'>.flex-center</code> rule: set display to <strong>flex</strong> and justify-content to <strong>center</strong> (centers its child image)</li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        ".margin-center {\n" +
        "  width: 60%;\n" +
        "  /* display and margin */\n" +
        "}\n" +
        "\n" +
        "/* add .flex-center rule */\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<h2>Method 1: margin auto</h2>\n" +
        "<img class=\"margin-center\" src=\"https://www.w3schools.com/css/img_5terre.jpg\" alt=\"Cinque Terre\">\n" +
        "\n" +
        "<h2>Method 2: flexbox</h2>\n" +
        "<div class=\"flex-center\">\n" +
        "  <img src=\"https://www.w3schools.com/css/img_5terre.jpg\" alt=\"Cinque Terre\" width=\"60%\">\n" +
        "</div>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        ".margin-center {\n" +
        "  width: 60%;\n" +
        "  display: block;\n" +
        "  margin: 0 auto;\n" +
        "}\n" +
        "\n" +
        ".flex-center {\n" +
        "  display: flex;\n" +
        "  justify-content: center;\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<h2>Method 1: margin auto</h2>\n" +
        "<img class=\"margin-center\" src=\"https://www.w3schools.com/css/img_5terre.jpg\" alt=\"Cinque Terre\">\n" +
        "\n" +
        "<h2>Method 2: flexbox</h2>\n" +
        "<div class=\"flex-center\">\n" +
        "  <img src=\"https://www.w3schools.com/css/img_5terre.jpg\" alt=\"Cinque Terre\" width=\"60%\">\n" +
        "</div>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasStyleTag", label: "Write CSS inside the <code class=\"w3-codespan\">&lt;style&gt;</code> tag", pattern: "<style>[\\s\\S]*?\\{[\\s\\S]*?</style>", flags: "i", linePattern: "</?style>", lineFlags: "i" },
        { type: "regex", id: "hasBlock", label: "Set <code class=\"w3-codespan\">.margin-center</code> display to <strong>block</strong>", pattern: "\\.margin-center\\s*\\{[^}]*display\\s*:\\s*block", flags: "i", linePattern: "display\\s*:\\s*block", lineFlags: "i" },
        { type: "regex", id: "hasMargin", label: "Set <code class=\"w3-codespan\">.margin-center</code> margin to <strong>0 auto</strong>", pattern: "\\.margin-center\\s*\\{[^}]*margin\\s*:\\s*0\\s+auto", flags: "i", linePattern: "margin\\s*:\\s*0\\s+auto", lineFlags: "i" },
        { type: "regex", id: "hasFlex", label: "Add <code class=\"w3-codespan\">.flex-center</code> display <strong>flex</strong>", pattern: "\\.flex-center\\s*\\{[^}]*display\\s*:\\s*flex", flags: "i", linePattern: "^\\.flex-center|display\\s*:\\s*flex", lineFlags: "i", lineScope: "^\\.flex-center\\s*\\{" },
        { type: "regex", id: "hasJustify", label: "Set <code class=\"w3-codespan\">.flex-center</code> justify-content to <strong>center</strong>", pattern: "\\.flex-center\\s*\\{[^}]*justify-content\\s*:\\s*center", flags: "i", linePattern: "^\\.flex-center|justify-content\\s*:\\s*center", lineFlags: "i", lineScope: "^\\.flex-center\\s*\\{" }
      ],
      commonMistakes: [
        { pattern: "text-align\\s*:\\s*center", flags: "i", msg: "This challenge uses <code class='w3-codespan'>margin: 0 auto</code> and <code class='w3-codespan'>flexbox</code> to center images, not <code class='w3-codespan'>text-align</code>." }
      ]
    }
  ]
};
