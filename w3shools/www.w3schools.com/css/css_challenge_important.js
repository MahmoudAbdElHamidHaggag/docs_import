window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "important_override",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>In the <code class='w3-codespan'>.highlight</code> rule, set color to <strong>red !important</strong> to override the ID selector</li>" +
        "<li style='margin-top:8px'>In the <code class='w3-codespan'>.highlight</code> rule, set background-color to <strong>yellow !important</strong></li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        "#title {\n" +
        "  color: blue;\n" +
        "  background-color: white;\n" +
        "}\n" +
        "\n" +
        ".highlight {\n" +
        "  /* color with !important */\n" +
        "  /* background-color with !important */\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<h1 id=\"title\" class=\"highlight\">Important Heading</h1>\n" +
        "<p>The !important rule overrides even the ID selector.</p>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        "#title {\n" +
        "  color: blue;\n" +
        "  background-color: white;\n" +
        "}\n" +
        "\n" +
        ".highlight {\n" +
        "  color: red !important;\n" +
        "  background-color: yellow !important;\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<h1 id=\"title\" class=\"highlight\">Important Heading</h1>\n" +
        "<p>The !important rule overrides even the ID selector.</p>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasStyleTag", label: "Write CSS inside the <code class=\"w3-codespan\">&lt;style&gt;</code> tag", pattern: "<style>[\\s\\S]*?\\{[\\s\\S]*?</style>", flags: "i", linePattern: "</?style>", lineFlags: "i" },
        { type: "regex", id: "hasColorImp", label: "Set color to <strong>red !important</strong>", pattern: "\\.highlight\\s*\\{[^}]*color\\s*:\\s*red\\s*!important", flags: "i", linePattern: "color\\s*:\\s*red\\s*!important", lineFlags: "i" },
        { type: "regex", id: "hasBgImp", label: "Set background-color to <strong>yellow !important</strong>", pattern: "\\.highlight\\s*\\{[^}]*background-color\\s*:\\s*yellow\\s*!important", flags: "i", linePattern: "background-color\\s*:\\s*yellow\\s*!important", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "color\\s*:\\s*red\\s*;", flags: "i", msg: "Add <code class='w3-codespan'>!important</code> after the value: <code class='w3-codespan'>color: red !important;</code>. Without it, the ID selector wins." }
      ]
    }
  ]
};
