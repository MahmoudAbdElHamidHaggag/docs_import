window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "transforms_methods",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Rotate <code class='w3-codespan'>#rotate</code> by <strong>20deg</strong> using <code class='w3-codespan'>transform: rotate(20deg)</code></li>" +
        "<li style='margin-top:8px'>Scale <code class='w3-codespan'>#scale</code> to <strong>1.5</strong> times its size using <code class='w3-codespan'>transform: scale(1.5)</code></li>" +
        "<li style='margin-top:8px'>Move <code class='w3-codespan'>#translate</code> <strong>50px</strong> right and <strong>20px</strong> down using <code class='w3-codespan'>transform: translate(50px, 20px)</code></li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        "div {\n" +
        "  width: 100px;\n" +
        "  height: 100px;\n" +
        "  background-color: #04AA6D;\n" +
        "  color: white;\n" +
        "  margin: 40px;\n" +
        "  display: inline-block;\n" +
        "  text-align: center;\n" +
        "  line-height: 100px;\n" +
        "}\n" +
        "\n" +
        "#rotate {\n" +
        "  /* rotate */\n" +
        "}\n" +
        "\n" +
        "#scale {\n" +
        "  /* scale */\n" +
        "}\n" +
        "\n" +
        "#translate {\n" +
        "  /* translate */\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div id=\"rotate\">Rotate</div>\n" +
        "<div id=\"scale\">Scale</div>\n" +
        "<div id=\"translate\">Move</div>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        "div {\n" +
        "  width: 100px;\n" +
        "  height: 100px;\n" +
        "  background-color: #04AA6D;\n" +
        "  color: white;\n" +
        "  margin: 40px;\n" +
        "  display: inline-block;\n" +
        "  text-align: center;\n" +
        "  line-height: 100px;\n" +
        "}\n" +
        "\n" +
        "#rotate {\n" +
        "  transform: rotate(20deg);\n" +
        "}\n" +
        "\n" +
        "#scale {\n" +
        "  transform: scale(1.5);\n" +
        "}\n" +
        "\n" +
        "#translate {\n" +
        "  transform: translate(50px, 20px);\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div id=\"rotate\">Rotate</div>\n" +
        "<div id=\"scale\">Scale</div>\n" +
        "<div id=\"translate\">Move</div>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasStyleTag", label: "Write CSS inside the <code class=\"w3-codespan\">&lt;style&gt;</code> tag", pattern: "<style>[\\s\\S]*?\\{[\\s\\S]*?</style>", flags: "i", linePattern: "</?style>", lineFlags: "i" },
        { type: "regex", id: "hasRotate", label: "Rotate <code class=\"w3-codespan\">#rotate</code> by <strong>20deg</strong>", pattern: "#rotate\\s*\\{[^}]*transform\\s*:\\s*rotate\\s*\\(\\s*20deg\\s*\\)", flags: "i", linePattern: "rotate\\s*\\(\\s*20deg", lineFlags: "i" },
        { type: "regex", id: "hasScale", label: "Scale <code class=\"w3-codespan\">#scale</code> to <strong>1.5</strong>", pattern: "#scale\\s*\\{[^}]*transform\\s*:\\s*scale\\s*\\(\\s*1\\.5\\s*\\)", flags: "i", linePattern: "scale\\s*\\(\\s*1\\.5", lineFlags: "i" },
        { type: "regex", id: "hasTranslate", label: "Translate <code class=\"w3-codespan\">#translate</code> by <strong>50px, 20px</strong>", pattern: "#translate\\s*\\{[^}]*transform\\s*:\\s*translate\\s*\\(\\s*50px\\s*,\\s*20px\\s*\\)", flags: "i", linePattern: "translate\\s*\\(\\s*50px", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "rotate\\s*\\(\\s*20\\s*\\)", flags: "i", msg: "Don't forget the unit! Use <code class='w3-codespan'>rotate(20deg)</code>, not <code class='w3-codespan'>rotate(20)</code>." }
      ]
    }
  ]
};
