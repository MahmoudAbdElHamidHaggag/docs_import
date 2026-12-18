window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "boxmodel_parts",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Set the <code class='w3-codespan'>div</code> width to <strong>300px</strong></li>" +
        "<li style='margin-top:8px'>Add <strong>25px</strong> of padding (space inside the border)</li>" +
        "<li style='margin-top:8px'>Add a border of <strong>5px solid navy</strong></li>" +
        "<li style='margin-top:8px'>Add <strong>20px</strong> of margin (space outside the border)</li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        "div {\n" +
        "  background-color: lightgray;\n" +
        "  /* width */\n" +
        "  /* padding (inside) */\n" +
        "  /* border */\n" +
        "  /* margin (outside) */\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<p>The CSS box model wraps every element: margin, border, padding, content.</p>\n" +
        "<div>This box has all four parts of the box model.</div>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        "div {\n" +
        "  background-color: lightgray;\n" +
        "  width: 300px;\n" +
        "  padding: 25px;\n" +
        "  border: 5px solid navy;\n" +
        "  margin: 20px;\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<p>The CSS box model wraps every element: margin, border, padding, content.</p>\n" +
        "<div>This box has all four parts of the box model.</div>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasStyleTag", label: "Write CSS inside the <code class=\"w3-codespan\">&lt;style&gt;</code> tag", pattern: "<style>[\\s\\S]*?\\{[\\s\\S]*?</style>", flags: "i", linePattern: "</?style>", lineFlags: "i" },
        { type: "regex", id: "hasWidth", label: "Set width to <strong>300px</strong>", pattern: "div\\s*\\{[^}]*width\\s*:\\s*300px", flags: "i", linePattern: "width\\s*:\\s*300px", lineFlags: "i" },
        { type: "regex", id: "hasPadding", label: "Set padding to <strong>25px</strong>", pattern: "div\\s*\\{[^}]*padding\\s*:\\s*25px", flags: "i", linePattern: "padding\\s*:\\s*25px", lineFlags: "i" },
        { type: "regex", id: "hasBorder", label: "Set border to <strong>5px solid navy</strong>", pattern: "div\\s*\\{[^}]*border\\s*:\\s*5px\\s+solid\\s+navy", flags: "i", linePattern: "border\\s*:\\s*5px", lineFlags: "i" },
        { type: "regex", id: "hasMargin", label: "Set margin to <strong>20px</strong>", pattern: "div\\s*\\{[^}]*margin\\s*:\\s*20px", flags: "i", linePattern: "margin\\s*:\\s*20px", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "margin\\s*:\\s*25px", flags: "i", msg: "The margin should be <strong>20px</strong> (outside the border), not 25px. The padding is 25px (inside the border)." }
      ]
    }
  ]
};
