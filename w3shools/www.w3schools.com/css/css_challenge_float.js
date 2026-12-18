window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "float_layout",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Float the <code class='w3-codespan'>img</code> to the <strong>left</strong></li>" +
        "<li style='margin-top:8px'>Add <strong>15px</strong> of margin-right to the <code class='w3-codespan'>img</code> so text doesn't touch it</li>" +
        "<li style='margin-top:8px'>Use <code class='w3-codespan'>clear: both</code> on the <code class='w3-codespan'>footer</code> so it appears below the floated image</li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        "img {\n" +
        "  width: 170px;\n" +
        "  /* float and margin */\n" +
        "}\n" +
        "\n" +
        "footer {\n" +
        "  background-color: lightgray;\n" +
        "  padding: 10px;\n" +
        "  /* clear the float */\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<h1>Float and Clear</h1>\n" +
        "<img src=\"pineapple.jpg\" alt=\"Pineapple\">\n" +
        "<p>The float property places an element to the left or right, allowing text to wrap around it. The clear property controls what happens next to floated elements.</p>\n" +
        "\n" +
        "<footer>Footer - should appear below the image.</footer>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        "img {\n" +
        "  width: 170px;\n" +
        "  float: left;\n" +
        "  margin-right: 15px;\n" +
        "}\n" +
        "\n" +
        "footer {\n" +
        "  background-color: lightgray;\n" +
        "  padding: 10px;\n" +
        "  clear: both;\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<h1>Float and Clear</h1>\n" +
        "<img src=\"pineapple.jpg\" alt=\"Pineapple\">\n" +
        "<p>The float property places an element to the left or right, allowing text to wrap around it. The clear property controls what happens next to floated elements.</p>\n" +
        "\n" +
        "<footer>Footer - should appear below the image.</footer>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasStyleTag", label: "Write CSS inside the <code class=\"w3-codespan\">&lt;style&gt;</code> tag", pattern: "<style>[\\s\\S]*?\\{[\\s\\S]*?</style>", flags: "i", linePattern: "</?style>", lineFlags: "i" },
        { type: "regex", id: "hasFloat", label: "Float the <code class=\"w3-codespan\">img</code> to the <strong>left</strong>", pattern: "img\\s*\\{[^}]*float\\s*:\\s*left", flags: "i", linePattern: "float\\s*:\\s*left", lineFlags: "i" },
        { type: "regex", id: "hasMargin", label: "Add <strong>15px</strong> margin-right to the <code class=\"w3-codespan\">img</code>", pattern: "img\\s*\\{[^}]*margin-right\\s*:\\s*15px", flags: "i", linePattern: "margin-right\\s*:\\s*15px", lineFlags: "i" },
        { type: "regex", id: "hasClear", label: "Clear the float on the <code class=\"w3-codespan\">footer</code>", pattern: "footer\\s*\\{[^}]*clear\\s*:\\s*both", flags: "i", linePattern: "clear\\s*:\\s*both", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "clear\\s*:\\s*left", flags: "i", msg: "Use <code class='w3-codespan'>clear: both</code> to clear floats from both sides. This is the most common and safest approach." }
      ]
    }
  ]
};
