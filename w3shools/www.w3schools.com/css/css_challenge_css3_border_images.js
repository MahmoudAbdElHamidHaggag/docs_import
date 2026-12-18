window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "border_image_shorthand",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Set the <code class='w3-codespan'>#box1</code> border-image-source to <strong>url(border.png)</strong></li>" +
        "<li style='margin-top:8px'>Set the <code class='w3-codespan'>#box1</code> border-image-slice to <strong>30</strong></li>" +
        "<li style='margin-top:8px'>On <code class='w3-codespan'>#box2</code>, use the shorthand <code class='w3-codespan'>border-image</code>: <strong>url(border.png) 30 round</strong></li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        "#box1 {\n" +
        "  border: 10px solid transparent;\n" +
        "  padding: 15px;\n" +
        "  /* border-image-source and border-image-slice */\n" +
        "}\n" +
        "\n" +
        "#box2 {\n" +
        "  border: 10px solid transparent;\n" +
        "  padding: 15px;\n" +
        "  /* border-image shorthand */\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div id=\"box1\">Individual properties</div><br>\n" +
        "<div id=\"box2\">Shorthand with round</div>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        "#box1 {\n" +
        "  border: 10px solid transparent;\n" +
        "  padding: 15px;\n" +
        "  border-image-source: url(border.png);\n" +
        "  border-image-slice: 30;\n" +
        "}\n" +
        "\n" +
        "#box2 {\n" +
        "  border: 10px solid transparent;\n" +
        "  padding: 15px;\n" +
        "  border-image: url(border.png) 30 round;\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div id=\"box1\">Individual properties</div><br>\n" +
        "<div id=\"box2\">Shorthand with round</div>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasStyleTag", label: "Write CSS inside the <code class=\"w3-codespan\">&lt;style&gt;</code> tag", pattern: "<style>[\\s\\S]*?\\{[\\s\\S]*?</style>", flags: "i", linePattern: "</?style>", lineFlags: "i" },
        { type: "regex", id: "hasSource", label: "Set <code class=\"w3-codespan\">#box1</code> border-image-source to <strong>url(border.png)</strong>", pattern: "#box1\\s*\\{[^}]*border-image-source\\s*:\\s*url\\s*\\(\\s*border\\.png\\s*\\)", flags: "i", linePattern: "border-image-source\\s*:\\s*url", lineFlags: "i" },
        { type: "regex", id: "hasSlice", label: "Set <code class=\"w3-codespan\">#box1</code> border-image-slice to <strong>30</strong>", pattern: "#box1\\s*\\{[^}]*border-image-slice\\s*:\\s*30", flags: "i", linePattern: "border-image-slice\\s*:\\s*30", lineFlags: "i" },
        { type: "regex", id: "hasShorthand", label: "Use <code class=\"w3-codespan\">border-image</code> shorthand on <code class=\"w3-codespan\">#box2</code>", pattern: "#box2\\s*\\{[^}]*border-image\\s*:[^}]*url\\s*\\(\\s*border\\.png\\s*\\)\\s+30\\s+round", flags: "i", linePattern: "border-image\\s*:.*border\\.png.*30.*round", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "#box1\\s*\\{[^}]*border-image\\s*:", flags: "i", msg: "For #box1, use the individual properties <code class='w3-codespan'>border-image-source</code> and <code class='w3-codespan'>border-image-slice</code>, not the shorthand." }
      ]
    }
  ]
};
