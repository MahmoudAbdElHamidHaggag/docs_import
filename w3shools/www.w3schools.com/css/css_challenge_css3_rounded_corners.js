window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "rounded_corners_variations",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Give <code class='w3-codespan'>#box1</code> a uniform border-radius of <strong>25px</strong></li>" +
        "<li style='margin-top:8px'>Give <code class='w3-codespan'>#box2</code> individual corner radii: <strong>15px 50px 30px 5px</strong> (top-left, top-right, bottom-right, bottom-left)</li>" +
        "<li style='margin-top:8px'>Give <code class='w3-codespan'>#box3</code> a border-radius of <strong>50%</strong> to make it a circle</li>" +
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
        "  margin: 10px 0;\n" +
        "  width: 200px;\n" +
        "  text-align: center;\n" +
        "}\n" +
        "\n" +
        "#box1 {\n" +
        "  /* uniform rounded corners */\n" +
        "}\n" +
        "\n" +
        "#box2 {\n" +
        "  /* four different corners */\n" +
        "}\n" +
        "\n" +
        "#box3 {\n" +
        "  height: 200px;\n" +
        "  line-height: 200px;\n" +
        "  /* make it a circle */\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div id=\"box1\">Rounded</div>\n" +
        "<div id=\"box2\">Four corners</div>\n" +
        "<div id=\"box3\">Circle</div>\n" +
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
        "  margin: 10px 0;\n" +
        "  width: 200px;\n" +
        "  text-align: center;\n" +
        "}\n" +
        "\n" +
        "#box1 {\n" +
        "  border-radius: 25px;\n" +
        "}\n" +
        "\n" +
        "#box2 {\n" +
        "  border-radius: 15px 50px 30px 5px;\n" +
        "}\n" +
        "\n" +
        "#box3 {\n" +
        "  height: 200px;\n" +
        "  line-height: 200px;\n" +
        "  border-radius: 50%;\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div id=\"box1\">Rounded</div>\n" +
        "<div id=\"box2\">Four corners</div>\n" +
        "<div id=\"box3\">Circle</div>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasStyleTag", label: "Write CSS inside the <code class=\"w3-codespan\">&lt;style&gt;</code> tag", pattern: "<style>[\\s\\S]*?\\{[\\s\\S]*?</style>", flags: "i", linePattern: "</?style>", lineFlags: "i" },
        { type: "regex", id: "hasUniform", label: "Give <code class=\"w3-codespan\">#box1</code> border-radius <strong>25px</strong>", pattern: "#box1\\s*\\{[^}]*border-radius\\s*:\\s*25px", flags: "i", linePattern: "border-radius\\s*:\\s*25px", lineFlags: "i" },
        { type: "regex", id: "hasFourCorners", label: "Give <code class=\"w3-codespan\">#box2</code> four corner values", pattern: "#box2\\s*\\{[^}]*border-radius\\s*:\\s*15px\\s+50px\\s+30px\\s+5px", flags: "i", linePattern: "border-radius\\s*:\\s*15px\\s+50px", lineFlags: "i" },
        { type: "regex", id: "hasCircle", label: "Give <code class=\"w3-codespan\">#box3</code> border-radius <strong>50%</strong>", pattern: "#box3\\s*\\{[^}]*border-radius\\s*:\\s*50%", flags: "i", linePattern: "border-radius\\s*:\\s*50%", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "#box3\\s*\\{[^}]*border-radius\\s*:\\s*100px", flags: "i", msg: "To make a perfect circle, use <code class='w3-codespan'>border-radius: 50%</code> - this works regardless of the element's size." }
      ]
    }
  ]
};
