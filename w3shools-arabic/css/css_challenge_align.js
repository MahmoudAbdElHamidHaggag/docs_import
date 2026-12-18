window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "align_methods",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Center the <code class='w3-codespan'>div</code> horizontally using <strong>margin: auto</strong> (it already has a width)</li>" +
        "<li style='margin-top:8px'>Center the text inside the <code class='w3-codespan'>div</code> using <strong>text-align: center</strong></li>" +
        "<li style='margin-top:8px'>Center the <code class='w3-codespan'>img</code> by making it <strong>display: block</strong> with <strong>margin: auto</strong></li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        "div {\n" +
        "  width: 60%;\n" +
        "  border: 1px solid gray;\n" +
        "  padding: 20px;\n" +
        "  /* center the div horizontally */\n" +
        "  /* center the text inside */\n" +
        "}\n" +
        "\n" +
        "img {\n" +
        "  width: 200px;\n" +
        "  /* center the image */\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div>\n" +
        "  <h1>Centered Content</h1>\n" +
        "  <p>This box and its text are centered.</p>\n" +
        "</div>\n" +
        "\n" +
        "<img src=\"img_5terre.jpg\" alt=\"Cinque Terre\">\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        "div {\n" +
        "  width: 60%;\n" +
        "  border: 1px solid gray;\n" +
        "  padding: 20px;\n" +
        "  margin: auto;\n" +
        "  text-align: center;\n" +
        "}\n" +
        "\n" +
        "img {\n" +
        "  width: 200px;\n" +
        "  display: block;\n" +
        "  margin: auto;\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div>\n" +
        "  <h1>Centered Content</h1>\n" +
        "  <p>This box and its text are centered.</p>\n" +
        "</div>\n" +
        "\n" +
        "<img src=\"img_5terre.jpg\" alt=\"Cinque Terre\">\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasStyleTag", label: "Write CSS inside the <code class=\"w3-codespan\">&lt;style&gt;</code> tag", pattern: "<style>[\\s\\S]*?\\{[\\s\\S]*?</style>", flags: "i", linePattern: "</?style>", lineFlags: "i" },
        { type: "regex", id: "hasDivMargin", label: "Center the <code class=\"w3-codespan\">div</code> with <strong>margin: auto</strong>", pattern: "div\\s*\\{[^}]*margin\\s*:\\s*auto", flags: "i", linePattern: "margin\\s*:\\s*auto", lineFlags: "i" },
        { type: "regex", id: "hasTextAlign", label: "Center text with <strong>text-align: center</strong>", pattern: "div\\s*\\{[^}]*text-align\\s*:\\s*center", flags: "i", linePattern: "text-align\\s*:\\s*center", lineFlags: "i" },
        { type: "regex", id: "hasImgBlock", label: "Make the <code class=\"w3-codespan\">img</code> a block element", pattern: "img\\s*\\{[^}]*display\\s*:\\s*block", flags: "i", linePattern: "display\\s*:\\s*block", lineFlags: "i" },
        { type: "regex", id: "hasImgMargin", label: "Center the <code class=\"w3-codespan\">img</code> with <strong>margin: auto</strong>", pattern: "img\\s*\\{[^}]*margin\\s*:\\s*auto", flags: "i", linePattern: "margin\\s*:\\s*auto", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "img\\s*\\{[^}]*text-align\\s*:\\s*center", flags: "i", msg: "<code class='w3-codespan'>text-align</code> doesn't work on images. To center an image, make it <code class='w3-codespan'>display: block</code> and use <code class='w3-codespan'>margin: auto</code>." }
      ]
    }
  ]
};
