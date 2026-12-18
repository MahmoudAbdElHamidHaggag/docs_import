window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "howto_three_methods",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Add an <strong>external</strong> stylesheet by inserting a <code class='w3-codespan'>&lt;link&gt;</code> element with rel <strong>\"stylesheet\"</strong> and href <strong>\"mystyle.css\"</strong></li>" +
        "<li style='margin-top:8px'>Add an <strong>internal</strong> stylesheet: inside the <code class='w3-codespan'>&lt;style&gt;</code> tag, set <code class='w3-codespan'>h1</code> color to <strong>navy</strong></li>" +
        "<li style='margin-top:8px'>Add an <strong>inline</strong> style: on the <code class='w3-codespan'>&lt;p&gt;</code> element, set <code class='w3-codespan'>color</code> to <strong>red</strong></li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<!-- add external stylesheet link here -->\n" +
        "<style>\n" +
        "/* add internal CSS here */\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<h1>Three Ways to Add CSS</h1>\n" +
        "<p>This paragraph uses inline CSS.</p>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<link rel=\"stylesheet\" href=\"mystyle.css\">\n" +
        "<style>\n" +
        "h1 {\n" +
        "  color: navy;\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<h1>Three Ways to Add CSS</h1>\n" +
        "<p style=\"color: red;\">This paragraph uses inline CSS.</p>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasStyleTag", label: "Write CSS inside the <code class=\"w3-codespan\">&lt;style&gt;</code> tag", pattern: "<style>[\\s\\S]*?\\{[\\s\\S]*?</style>", flags: "i", linePattern: "</?style>", lineFlags: "i" },
        { type: "regex", id: "hasLink", label: "Add a <code class=\"w3-codespan\">&lt;link&gt;</code> element with rel <strong>\"stylesheet\"</strong> and href <strong>\"mystyle.css\"</strong>", pattern: "<link[^>]*rel\\s*=\\s*[\"']stylesheet[\"'][^>]*href\\s*=\\s*[\"']mystyle\\.css[\"'][^>]*/?>|<link[^>]*href\\s*=\\s*[\"']mystyle\\.css[\"'][^>]*rel\\s*=\\s*[\"']stylesheet[\"'][^>]*/?>", flags: "i", linePattern: "<link[^>]*mystyle\\.css", lineFlags: "i" },
        { type: "regex", id: "hasInternal", label: "In the <code class=\"w3-codespan\">&lt;style&gt;</code> tag, set <code class=\"w3-codespan\">h1</code> color to <strong>navy</strong>", pattern: "<style>[\\s\\S]*h1\\s*\\{[^}]*color\\s*:\\s*navy", flags: "i", linePattern: "color\\s*:\\s*navy", lineFlags: "i" },
        { type: "regex", id: "hasInline", label: "Add an inline <code class=\"w3-codespan\">style</code> on the <code class=\"w3-codespan\">&lt;p&gt;</code> with color <strong>red</strong>", pattern: "<p[^>]*style\\s*=\\s*[\"'][^\"']*color\\s*:\\s*red", flags: "i", linePattern: "<p[^>]*style\\s*=.*color\\s*:\\s*red", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "<style[^>]*src\\s*=", flags: "i", msg: "The <code class='w3-codespan'>&lt;style&gt;</code> tag is for internal CSS. To link an external file, use <code class='w3-codespan'>&lt;link rel=\"stylesheet\" href=\"mystyle.css\"&gt;</code>." },
        { pattern: "<link[^>]*type\\s*=\\s*[\"']text/css[\"']", flags: "i", msg: "The <code class='w3-codespan'>type=\"text/css\"</code> attribute is no longer needed in HTML5. Just use <code class='w3-codespan'>&lt;link rel=\"stylesheet\" href=\"mystyle.css\"&gt;</code>." }
      ]
    }
  ]
};
