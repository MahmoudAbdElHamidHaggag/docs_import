window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "link_all_states",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Style <code class='w3-codespan'>a:link</code> with color <strong>#04AA6D</strong> and text-decoration <strong>none</strong></li>" +
        "<li style='margin-top:8px'>Style <code class='w3-codespan'>a:visited</code> with color <strong>gray</strong></li>" +
        "<li style='margin-top:8px'>Add an <code class='w3-codespan'>a:hover</code> rule: set color to <strong>#028a4e</strong> and text-decoration to <strong>underline</strong></li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        "a:link {\n" +
        "  /* color and text-decoration */\n" +
        "}\n" +
        "\n" +
        "a:visited {\n" +
        "  /* color */\n" +
        "}\n" +
        "\n" +
        "/* add a:hover rule here */\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<h2>Styled Links</h2>\n" +
        "<p><a href=\"https://www.w3schools.com\">W3Schools</a></p>\n" +
        "<p><a href=\"https://www.w3schools.com/css\">CSS Tutorial</a></p>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        "a:link {\n" +
        "  color: #04AA6D;\n" +
        "  text-decoration: none;\n" +
        "}\n" +
        "\n" +
        "a:visited {\n" +
        "  color: gray;\n" +
        "}\n" +
        "\n" +
        "a:hover {\n" +
        "  color: #028a4e;\n" +
        "  text-decoration: underline;\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<h2>Styled Links</h2>\n" +
        "<p><a href=\"https://www.w3schools.com\">W3Schools</a></p>\n" +
        "<p><a href=\"https://www.w3schools.com/css\">CSS Tutorial</a></p>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasStyleTag", label: "Write CSS inside the <code class=\"w3-codespan\">&lt;style&gt;</code> tag", pattern: "<style>[\\s\\S]*?\\{[\\s\\S]*?</style>", flags: "i", linePattern: "</?style>", lineFlags: "i" },
        { type: "regex", id: "hasLinkColor", label: "Set <code class=\"w3-codespan\">a:link</code> color to <strong>#04AA6D</strong>", pattern: "a:link\\s*\\{[^}]*color\\s*:\\s*#04AA6D", flags: "i", linePattern: "a:link|color\\s*:\\s*#04AA6D", lineFlags: "i" },
        { type: "regex", id: "hasLinkDecor", label: "Set <code class=\"w3-codespan\">a:link</code> text-decoration to <strong>none</strong>", pattern: "a:link\\s*\\{[^}]*text-decoration\\s*:\\s*none", flags: "i", linePattern: "a:link|text-decoration\\s*:\\s*none", lineFlags: "i" },
        { type: "regex", id: "hasVisited", label: "Set <code class=\"w3-codespan\">a:visited</code> color to <strong>gray</strong>", pattern: "a:visited\\s*\\{[^}]*color\\s*:\\s*gray", flags: "i", linePattern: "a:visited|color\\s*:\\s*gray", lineFlags: "i" },
        { type: "regex", id: "hasHoverColor", label: "Set <code class=\"w3-codespan\">a:hover</code> color to <strong>#028a4e</strong>", pattern: "a:hover\\s*\\{[^}]*color\\s*:\\s*#028a4e", flags: "i", linePattern: "a:hover|color\\s*:\\s*#028a4e", lineFlags: "i", lineScope: "a:hover\\s*\\{" },
        { type: "regex", id: "hasHoverDecor", label: "Set <code class=\"w3-codespan\">a:hover</code> text-decoration to <strong>underline</strong>", pattern: "a:hover\\s*\\{[^}]*text-decoration\\s*:\\s*underline", flags: "i", linePattern: "a:hover|text-decoration\\s*:\\s*underline", lineFlags: "i", lineScope: "a:hover\\s*\\{" }
      ],
      commonMistakes: [
        { pattern: "a\\s*\\{[^}]*color", flags: "i", msg: "Style specific link states like <code class='w3-codespan'>a:link</code>, <code class='w3-codespan'>a:visited</code>, and <code class='w3-codespan'>a:hover</code> instead of just <code class='w3-codespan'>a</code>." }
      ]
    }
  ]
};
