window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "3dtransforms_axes",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Rotate <code class='w3-codespan'>#rotX</code> around the X-axis by <strong>45deg</strong> using <code class='w3-codespan'>transform: rotateX(45deg)</code></li>" +
        "<li style='margin-top:8px'>Rotate <code class='w3-codespan'>#rotY</code> around the Y-axis by <strong>45deg</strong> using <code class='w3-codespan'>transform: rotateY(45deg)</code></li>" +
        "<li style='margin-top:8px'>Rotate <code class='w3-codespan'>#rotZ</code> around the Z-axis by <strong>45deg</strong> using <code class='w3-codespan'>transform: rotateZ(45deg)</code></li>" +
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
        "#rotX {\n" +
        "  /* rotateX */\n" +
        "}\n" +
        "\n" +
        "#rotY {\n" +
        "  /* rotateY */\n" +
        "}\n" +
        "\n" +
        "#rotZ {\n" +
        "  /* rotateZ */\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div id=\"rotX\">X-axis</div>\n" +
        "<div id=\"rotY\">Y-axis</div>\n" +
        "<div id=\"rotZ\">Z-axis</div>\n" +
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
        "#rotX {\n" +
        "  transform: rotateX(45deg);\n" +
        "}\n" +
        "\n" +
        "#rotY {\n" +
        "  transform: rotateY(45deg);\n" +
        "}\n" +
        "\n" +
        "#rotZ {\n" +
        "  transform: rotateZ(45deg);\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div id=\"rotX\">X-axis</div>\n" +
        "<div id=\"rotY\">Y-axis</div>\n" +
        "<div id=\"rotZ\">Z-axis</div>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasStyleTag", label: "Write CSS inside the <code class=\"w3-codespan\">&lt;style&gt;</code> tag", pattern: "<style>[\\s\\S]*?\\{[\\s\\S]*?</style>", flags: "i", linePattern: "</?style>", lineFlags: "i" },
        { type: "regex", id: "hasRotX", label: "Rotate <code class=\"w3-codespan\">#rotX</code> with <strong>rotateX(45deg)</strong>", pattern: "#rotX\\s*\\{[^}]*transform\\s*:\\s*rotateX\\s*\\(\\s*45deg\\s*\\)", flags: "i", linePattern: "rotateX\\s*\\(\\s*45deg", lineFlags: "i" },
        { type: "regex", id: "hasRotY", label: "Rotate <code class=\"w3-codespan\">#rotY</code> with <strong>rotateY(45deg)</strong>", pattern: "#rotY\\s*\\{[^}]*transform\\s*:\\s*rotateY\\s*\\(\\s*45deg\\s*\\)", flags: "i", linePattern: "rotateY\\s*\\(\\s*45deg", lineFlags: "i" },
        { type: "regex", id: "hasRotZ", label: "Rotate <code class=\"w3-codespan\">#rotZ</code> with <strong>rotateZ(45deg)</strong>", pattern: "#rotZ\\s*\\{[^}]*transform\\s*:\\s*rotateZ\\s*\\(\\s*45deg\\s*\\)", flags: "i", linePattern: "rotateZ\\s*\\(\\s*45deg", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "rotate\\s*\\(\\s*45deg\\s*\\)", flags: "i", msg: "For 3D transforms, use the axis-specific functions: <code class='w3-codespan'>rotateX()</code>, <code class='w3-codespan'>rotateY()</code>, or <code class='w3-codespan'>rotateZ()</code>." }
      ]
    }
  ]
};
