window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "colors_rgba_hsla",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Set the <code class='w3-codespan'>#rgba-box</code> background-color to <strong>rgba(255, 0, 0, 0.5)</strong> (semi-transparent red)</li>" +
        "<li style='margin-top:8px'>Set the <code class='w3-codespan'>#hsla-box</code> background-color to <strong>hsla(120, 100%, 50%, 0.3)</strong> (semi-transparent green)</li>" +
        "<li style='margin-top:8px'>Set the <code class='w3-codespan'>#hex-box</code> background-color to <strong>#ff6347</strong> (Tomato in hex)</li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        "div {\n" +
        "  padding: 20px;\n" +
        "  margin: 10px 0;\n" +
        "  color: white;\n" +
        "}\n" +
        "\n" +
        "#rgba-box {\n" +
        "  /* rgba color */\n" +
        "}\n" +
        "\n" +
        "#hsla-box {\n" +
        "  /* hsla color */\n" +
        "}\n" +
        "\n" +
        "#hex-box {\n" +
        "  /* hex color */\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div id=\"rgba-box\">RGBA - semi-transparent red</div>\n" +
        "<div id=\"hsla-box\">HSLA - semi-transparent green</div>\n" +
        "<div id=\"hex-box\">HEX - Tomato</div>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        "div {\n" +
        "  padding: 20px;\n" +
        "  margin: 10px 0;\n" +
        "  color: white;\n" +
        "}\n" +
        "\n" +
        "#rgba-box {\n" +
        "  background-color: rgba(255, 0, 0, 0.5);\n" +
        "}\n" +
        "\n" +
        "#hsla-box {\n" +
        "  background-color: hsla(120, 100%, 50%, 0.3);\n" +
        "}\n" +
        "\n" +
        "#hex-box {\n" +
        "  background-color: #ff6347;\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div id=\"rgba-box\">RGBA - semi-transparent red</div>\n" +
        "<div id=\"hsla-box\">HSLA - semi-transparent green</div>\n" +
        "<div id=\"hex-box\">HEX - Tomato</div>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasStyleTag", label: "Write CSS inside the <code class=\"w3-codespan\">&lt;style&gt;</code> tag", pattern: "<style>[\\s\\S]*?\\{[\\s\\S]*?</style>", flags: "i", linePattern: "</?style>", lineFlags: "i" },
        { type: "regex", id: "hasRgba", label: "Set <code class=\"w3-codespan\">#rgba-box</code> to <strong>rgba(255, 0, 0, 0.5)</strong>", pattern: "#rgba-box\\s*\\{[^}]*background-color\\s*:\\s*rgba\\s*\\(\\s*255\\s*,\\s*0\\s*,\\s*0\\s*,\\s*0\\.5\\s*\\)", flags: "i", linePattern: "rgba\\s*\\(\\s*255", lineFlags: "i" },
        { type: "regex", id: "hasHsla", label: "Set <code class=\"w3-codespan\">#hsla-box</code> to <strong>hsla(120, 100%, 50%, 0.3)</strong>", pattern: "#hsla-box\\s*\\{[^}]*background-color\\s*:\\s*hsla\\s*\\(\\s*120", flags: "i", linePattern: "hsla\\s*\\(\\s*120", lineFlags: "i" },
        { type: "regex", id: "hasHex", label: "Set <code class=\"w3-codespan\">#hex-box</code> to <strong>#ff6347</strong>", pattern: "#hex-box\\s*\\{[^}]*background-color\\s*:\\s*#ff6347", flags: "i", linePattern: "#ff6347", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "#rgba-box\\s*\\{[^}]*background-color\\s*:\\s*red", flags: "i", msg: "Use <code class='w3-codespan'>rgba(255, 0, 0, 0.5)</code> to get a semi-transparent red. The plain color name <code class='w3-codespan'>red</code> has no transparency." }
      ]
    }
  ]
};
