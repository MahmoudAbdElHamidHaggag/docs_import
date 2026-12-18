window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "shadows_text_and_box",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Add a text-shadow to the <code class='w3-codespan'>h1</code>: <strong>2px 2px 5px red</strong></li>" +
        "<li style='margin-top:8px'>Add a box-shadow to the <code class='w3-codespan'>.card</code>: <strong>0 4px 8px rgba(0,0,0,0.2)</strong></li>" +
        "<li style='margin-top:8px'>On hover (<code class='w3-codespan'>.card:hover</code>), change box-shadow to <strong>0 8px 16px rgba(0,0,0,0.3)</strong></li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        "h1 {\n" +
        "  /* text shadow */\n" +
        "}\n" +
        "\n" +
        ".card {\n" +
        "  padding: 20px;\n" +
        "  margin: 20px 0;\n" +
        "  transition: box-shadow 0.3s;\n" +
        "  /* box shadow */\n" +
        "}\n" +
        "\n" +
        ".card:hover {\n" +
        "  /* deeper shadow */\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<h1>Shadow Effects</h1>\n" +
        "<div class=\"card\">\n" +
        "  <h2>Card Title</h2>\n" +
        "  <p>Hover over this card to see the shadow grow.</p>\n" +
        "</div>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        "h1 {\n" +
        "  text-shadow: 2px 2px 5px red;\n" +
        "}\n" +
        "\n" +
        ".card {\n" +
        "  padding: 20px;\n" +
        "  margin: 20px 0;\n" +
        "  transition: box-shadow 0.3s;\n" +
        "  box-shadow: 0 4px 8px rgba(0,0,0,0.2);\n" +
        "}\n" +
        "\n" +
        ".card:hover {\n" +
        "  box-shadow: 0 8px 16px rgba(0,0,0,0.3);\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<h1>Shadow Effects</h1>\n" +
        "<div class=\"card\">\n" +
        "  <h2>Card Title</h2>\n" +
        "  <p>Hover over this card to see the shadow grow.</p>\n" +
        "</div>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasStyleTag", label: "Write CSS inside the <code class=\"w3-codespan\">&lt;style&gt;</code> tag", pattern: "<style>[\\s\\S]*?\\{[\\s\\S]*?</style>", flags: "i", linePattern: "</?style>", lineFlags: "i" },
        { type: "regex", id: "hasTextShadow", label: "Add text-shadow to <code class=\"w3-codespan\">h1</code>: <strong>2px 2px 5px red</strong>", pattern: "h1\\s*\\{[^}]*text-shadow\\s*:\\s*2px\\s+2px\\s+5px\\s+red", flags: "i", linePattern: "text-shadow\\s*:\\s*2px", lineFlags: "i" },
        { type: "regex", id: "hasBoxShadow", label: "Add box-shadow to <code class=\"w3-codespan\">.card</code>", pattern: "\\.card\\s*\\{[^}]*box-shadow\\s*:\\s*0\\s+4px\\s+8px", flags: "i", linePattern: "box-shadow\\s*:\\s*0\\s+4px\\s+8px", lineFlags: "i" },
        { type: "regex", id: "hasHoverShadow", label: "On hover, deepen the shadow", pattern: "\\.card:hover\\s*\\{[^}]*box-shadow\\s*:\\s*0\\s+8px\\s+16px", flags: "i", linePattern: "box-shadow\\s*:\\s*0\\s+8px\\s+16px", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "h1\\s*\\{[^}]*box-shadow", flags: "i", msg: "Use <code class='w3-codespan'>text-shadow</code> for text, not <code class='w3-codespan'>box-shadow</code>. Box-shadow is for elements/containers." }
      ]
    }
  ]
};
