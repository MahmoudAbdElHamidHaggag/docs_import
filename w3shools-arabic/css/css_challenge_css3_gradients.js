window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "gradient_types",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Give <code class='w3-codespan'>#linear</code> a linear gradient from <strong>red</strong> to <strong>yellow</strong> going <strong>to right</strong></li>" +
        "<li style='margin-top:8px'>Give <code class='w3-codespan'>#radial</code> a radial gradient from <strong>red</strong> to <strong>yellow</strong></li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        "div {\n" +
        "  height: 100px;\n" +
        "  color: white;\n" +
        "  padding: 20px;\n" +
        "  margin: 10px 0;\n" +
        "  font-size: 20px;\n" +
        "}\n" +
        "\n" +
        "#linear {\n" +
        "  /* linear-gradient to right */\n" +
        "}\n" +
        "\n" +
        "#radial {\n" +
        "  /* radial-gradient */\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div id=\"linear\">Linear Gradient</div>\n" +
        "<div id=\"radial\">Radial Gradient</div>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        "div {\n" +
        "  height: 100px;\n" +
        "  color: white;\n" +
        "  padding: 20px;\n" +
        "  margin: 10px 0;\n" +
        "  font-size: 20px;\n" +
        "}\n" +
        "\n" +
        "#linear {\n" +
        "  background-image: linear-gradient(to right, red, yellow);\n" +
        "}\n" +
        "\n" +
        "#radial {\n" +
        "  background-image: radial-gradient(red, yellow);\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div id=\"linear\">Linear Gradient</div>\n" +
        "<div id=\"radial\">Radial Gradient</div>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasStyleTag", label: "Write CSS inside the <code class=\"w3-codespan\">&lt;style&gt;</code> tag", pattern: "<style>[\\s\\S]*?\\{[\\s\\S]*?</style>", flags: "i", linePattern: "</?style>", lineFlags: "i" },
        { type: "regex", id: "hasLinear", label: "Give <code class=\"w3-codespan\">#linear</code> a linear-gradient to right", pattern: "#linear\\s*\\{[^}]*background-image\\s*:\\s*linear-gradient\\s*\\(\\s*to\\s+right", flags: "i", linePattern: "linear-gradient.*to\\s+right", lineFlags: "i" },
        { type: "regex", id: "hasLinearColors", label: "Linear gradient goes from <strong>red</strong> to <strong>yellow</strong>", pattern: "#linear\\s*\\{[^}]*linear-gradient[^)]*red[^)]*yellow", flags: "i", linePattern: "red.*yellow", lineFlags: "i" },
        { type: "regex", id: "hasRadial", label: "Give <code class=\"w3-codespan\">#radial</code> a radial-gradient", pattern: "#radial\\s*\\{[^}]*background-image\\s*:\\s*radial-gradient", flags: "i", linePattern: "radial-gradient", lineFlags: "i" },
        { type: "regex", id: "hasRadialColors", label: "Radial gradient goes from <strong>red</strong> to <strong>yellow</strong>", pattern: "#radial\\s*\\{[^}]*radial-gradient[^)]*red[^)]*yellow", flags: "i", linePattern: "red.*yellow", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "background-color\\s*:\\s*linear-gradient", flags: "i", msg: "Gradients use <code class='w3-codespan'>background-image</code>, not <code class='w3-codespan'>background-color</code>." }
      ]
    }
  ]
};
