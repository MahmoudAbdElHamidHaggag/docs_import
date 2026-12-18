window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "website_layout_sections",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Style the <code class='w3-codespan'>header</code>: set background-color to <strong>dimgray</strong>, color to <strong>white</strong>, padding to <strong>20px</strong>, and text-align to <strong>center</strong></li>" +
        "<li style='margin-top:8px'>Style the <code class='w3-codespan'>footer</code>: set background-color to <strong>dimgray</strong>, color to <strong>white</strong>, padding to <strong>10px</strong>, and text-align to <strong>center</strong></li>" +
        "<li style='margin-top:8px'>Style the <code class='w3-codespan'>main</code>: set max-width to <strong>800px</strong>, margin to <strong>0 auto</strong>, and padding to <strong>20px</strong></li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        "header {\n" +
        "  /* background-color, color, padding, text-align */\n" +
        "}\n" +
        "\n" +
        "main {\n" +
        "  /* max-width, margin, padding */\n" +
        "}\n" +
        "\n" +
        "footer {\n" +
        "  /* background-color, color, padding, text-align */\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<header>\n" +
        "  <h1>My Website</h1>\n" +
        "</header>\n" +
        "\n" +
        "<main>\n" +
        "  <h2>Welcome</h2>\n" +
        "  <p>This is the main content area.</p>\n" +
        "</main>\n" +
        "\n" +
        "<footer>\n" +
        "  <p>Footer &copy; 2025</p>\n" +
        "</footer>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        "header {\n" +
        "  background-color: dimgray;\n" +
        "  color: white;\n" +
        "  padding: 20px;\n" +
        "  text-align: center;\n" +
        "}\n" +
        "\n" +
        "main {\n" +
        "  max-width: 800px;\n" +
        "  margin: 0 auto;\n" +
        "  padding: 20px;\n" +
        "}\n" +
        "\n" +
        "footer {\n" +
        "  background-color: dimgray;\n" +
        "  color: white;\n" +
        "  padding: 10px;\n" +
        "  text-align: center;\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<header>\n" +
        "  <h1>My Website</h1>\n" +
        "</header>\n" +
        "\n" +
        "<main>\n" +
        "  <h2>Welcome</h2>\n" +
        "  <p>This is the main content area.</p>\n" +
        "</main>\n" +
        "\n" +
        "<footer>\n" +
        "  <p>Footer &copy; 2025</p>\n" +
        "</footer>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasStyleTag", label: "Write CSS inside the <code class=\"w3-codespan\">&lt;style&gt;</code> tag", pattern: "<style>[\\s\\S]*?\\{[\\s\\S]*?</style>", flags: "i", linePattern: "</?style>", lineFlags: "i" },
        { type: "regex", id: "hasHeaderBg", label: "Set <code class=\"w3-codespan\">header</code> background-color to <strong>dimgray</strong>", pattern: "header\\s*\\{[^}]*background-color\\s*:\\s*dimgray", flags: "i", linePattern: "background-color\\s*:\\s*dimgray", lineFlags: "i" },
        { type: "regex", id: "hasHeaderPad", label: "Set <code class=\"w3-codespan\">header</code> padding to <strong>20px</strong>", pattern: "header\\s*\\{[^}]*padding\\s*:\\s*20px", flags: "i", linePattern: "padding\\s*:\\s*20px", lineFlags: "i" },
        { type: "regex", id: "hasMainMax", label: "Set <code class=\"w3-codespan\">main</code> max-width to <strong>800px</strong>", pattern: "main\\s*\\{[^}]*max-width\\s*:\\s*800px", flags: "i", linePattern: "max-width\\s*:\\s*800px", lineFlags: "i" },
        { type: "regex", id: "hasMainMargin", label: "Set <code class=\"w3-codespan\">main</code> margin to <strong>0 auto</strong>", pattern: "main\\s*\\{[^}]*margin\\s*:\\s*0\\s+auto", flags: "i", linePattern: "margin\\s*:\\s*0\\s+auto", lineFlags: "i" },
        { type: "regex", id: "hasFooterBg", label: "Set <code class=\"w3-codespan\">footer</code> background-color to <strong>dimgray</strong>", pattern: "footer\\s*\\{[^}]*background-color\\s*:\\s*dimgray", flags: "i", linePattern: "background-color\\s*:\\s*dimgray", lineFlags: "i" },
        { type: "regex", id: "hasFooterPad", label: "Set <code class=\"w3-codespan\">footer</code> padding to <strong>10px</strong>", pattern: "footer\\s*\\{[^}]*padding\\s*:\\s*10px", flags: "i", linePattern: "padding\\s*:\\s*10px", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "main\\s*\\{[^}]*margin\\s*:\\s*auto\\s*;", flags: "i", msg: "Use <code class='w3-codespan'>margin: 0 auto</code> to center the main content - this sets top/bottom to 0 and left/right to auto." }
      ]
    }
  ]
};
