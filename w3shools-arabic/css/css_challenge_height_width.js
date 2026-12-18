window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "height_width_simple",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Set the <code class='w3-codespan'>div</code> width to <strong>200px</strong></li>" +
        "<li style='margin-top:8px'>Set the <code class='w3-codespan'>div</code> height to <strong>100px</strong></li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        "div {\n" +
        "  background-color: #04AA6D;\n" +
        "  color: white;\n" +
        "  padding: 20px;\n" +
        "  /* width and height */\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div>This div has a specific width and height.</div>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        "div {\n" +
        "  background-color: #04AA6D;\n" +
        "  color: white;\n" +
        "  padding: 20px;\n" +
        "  width: 200px;\n" +
        "  height: 100px;\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div>This div has a specific width and height.</div>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasStyleTag", label: "Write CSS inside the <code class=\"w3-codespan\">&lt;style&gt;</code> tag", pattern: "<style>[\\s\\S]*?\\{[\\s\\S]*?</style>", flags: "i", linePattern: "</?style>", lineFlags: "i" },
        { type: "regex", id: "hasWidth", label: "Set <code class=\"w3-codespan\">div</code> width to <strong>200px</strong>", pattern: "div\\s*\\{[^}]*width\\s*:\\s*200px", flags: "i", linePattern: "width\\s*:\\s*200px", lineFlags: "i" },
        { type: "regex", id: "hasHeight", label: "Set <code class=\"w3-codespan\">div</code> height to <strong>100px</strong>", pattern: "div\\s*\\{[^}]*height\\s*:\\s*100px", flags: "i", linePattern: "height\\s*:\\s*100px", lineFlags: "i" }
      ],
      commonMistakes: []
    }
  ]
};
