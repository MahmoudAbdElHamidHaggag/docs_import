window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "flexbox_responsive_nav",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Set the <code class='w3-codespan'>.navbar</code> display to <strong>flex</strong> and justify-content to <strong>space-around</strong></li>" +
        "<li style='margin-top:8px'>Create a media query for <strong>max-width: 600px</strong></li>" +
        "<li style='margin-top:8px'>Inside the query, change <code class='w3-codespan'>.navbar</code> flex-direction to <strong>column</strong> and align-items to <strong>center</strong></li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        ".navbar {\n" +
        "  background-color: dimgray;\n" +
        "  /* display and justify-content */\n" +
        "}\n" +
        "\n" +
        ".navbar a {\n" +
        "  color: white;\n" +
        "  padding: 14px 20px;\n" +
        "  text-decoration: none;\n" +
        "}\n" +
        "\n" +
        "/* media query for small screens */\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div class=\"navbar\">\n" +
        "  <a href=\"#\">Home</a>\n" +
        "  <a href=\"#\">About</a>\n" +
        "  <a href=\"#\">Services</a>\n" +
        "  <a href=\"#\">Contact</a>\n" +
        "</div>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        ".navbar {\n" +
        "  background-color: dimgray;\n" +
        "  display: flex;\n" +
        "  justify-content: space-around;\n" +
        "}\n" +
        "\n" +
        ".navbar a {\n" +
        "  color: white;\n" +
        "  padding: 14px 20px;\n" +
        "  text-decoration: none;\n" +
        "}\n" +
        "\n" +
        "@media (max-width: 600px) {\n" +
        "  .navbar {\n" +
        "    flex-direction: column;\n" +
        "    align-items: center;\n" +
        "  }\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div class=\"navbar\">\n" +
        "  <a href=\"#\">Home</a>\n" +
        "  <a href=\"#\">About</a>\n" +
        "  <a href=\"#\">Services</a>\n" +
        "  <a href=\"#\">Contact</a>\n" +
        "</div>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasStyleTag", label: "Write CSS inside the <code class=\"w3-codespan\">&lt;style&gt;</code> tag", pattern: "<style>[\\s\\S]*?\\{[\\s\\S]*?</style>", flags: "i", linePattern: "</?style>", lineFlags: "i" },
        { type: "regex", id: "hasFlex", label: "Set <code class=\"w3-codespan\">.navbar</code> display to <strong>flex</strong>", pattern: "\\.navbar\\s*\\{[^}]*display\\s*:\\s*flex", flags: "i", linePattern: "display\\s*:\\s*flex", lineFlags: "i" },
        { type: "regex", id: "hasJustify", label: "Set justify-content to <strong>space-around</strong>", pattern: "\\.navbar\\s*\\{[^}]*justify-content\\s*:\\s*space-around", flags: "i", linePattern: "justify-content\\s*:\\s*space-around", lineFlags: "i" },
        { type: "regex", id: "hasMedia", label: "Create a media query for <strong>max-width: 600px</strong>", pattern: "@media[^{]*\\(\\s*max-width\\s*:\\s*600px\\s*\\)", flags: "i", linePattern: "@media.*600px", lineFlags: "i" },
        { type: "regex", id: "hasColumn", label: "Inside the query, set flex-direction to <strong>column</strong>", pattern: "flex-direction\\s*:\\s*column", flags: "i", linePattern: "flex-direction\\s*:\\s*column", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "flex-direction\\s*:\\s*column[^}]*(?!@media)", flags: "i", msg: "Put the <code class='w3-codespan'>flex-direction: column</code> inside the media query, not in the base rule. The navbar should only stack on small screens." }
      ]
    }
  ]
};
