window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "pseudo_classes_hover_focus_child",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Set the <code class='w3-codespan'>button</code> background-color to <strong>#04AA6D</strong>, color to <strong>white</strong>, and border to <strong>none</strong></li>" +
        "<li style='margin-top:8px'>Add a <code class='w3-codespan'>button:hover</code> rule: set background-color to <strong>#028a4e</strong></li>" +
        "<li style='margin-top:8px'>Add an <code class='w3-codespan'>input:focus</code> rule: set outline to <strong>2px solid #04AA6D</strong></li>" +
        "<li style='margin-top:8px'>Add a <code class='w3-codespan'>p:first-child</code> rule: set font-weight to <strong>bold</strong></li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        "button {\n" +
        "  padding: 10px 20px;\n" +
        "  font-size: 16px;\n" +
        "  cursor: pointer;\n" +
        "  /* background-color, color, border */\n" +
        "}\n" +
        "\n" +
        "/* add button:hover rule */\n" +
        "\n" +
        "/* add input:focus rule */\n" +
        "\n" +
        "/* add p:first-child rule */\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div>\n" +
        "  <p>This first paragraph should be bold (first-child).</p>\n" +
        "  <p>This paragraph is normal.</p>\n" +
        "</div>\n" +
        "\n" +
        "<button>Hover over me</button>\n" +
        "<br><br>\n" +
        "<input type=\"text\" placeholder=\"Click to focus\">\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        "button {\n" +
        "  padding: 10px 20px;\n" +
        "  font-size: 16px;\n" +
        "  cursor: pointer;\n" +
        "  background-color: #04AA6D;\n" +
        "  color: white;\n" +
        "  border: none;\n" +
        "}\n" +
        "\n" +
        "button:hover {\n" +
        "  background-color: #028a4e;\n" +
        "}\n" +
        "\n" +
        "input:focus {\n" +
        "  outline: 2px solid #04AA6D;\n" +
        "}\n" +
        "\n" +
        "p:first-child {\n" +
        "  font-weight: bold;\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div>\n" +
        "  <p>This first paragraph should be bold (first-child).</p>\n" +
        "  <p>This paragraph is normal.</p>\n" +
        "</div>\n" +
        "\n" +
        "<button>Hover over me</button>\n" +
        "<br><br>\n" +
        "<input type=\"text\" placeholder=\"Click to focus\">\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasStyleTag", label: "Write CSS inside the <code class=\"w3-codespan\">&lt;style&gt;</code> tag", pattern: "<style>[\\s\\S]*?\\{[\\s\\S]*?</style>", flags: "i", linePattern: "</?style>", lineFlags: "i" },
        { type: "regex", id: "hasBtnBg", label: "Set <code class=\"w3-codespan\">button</code> background-color to <strong>#04AA6D</strong>", pattern: "button\\s*\\{[^}]*background-color\\s*:\\s*#04AA6D", flags: "i", linePattern: "^\\s+background-color\\s*:\\s*#04AA6D", lineFlags: "i" },
        { type: "regex", id: "hasBtnColor", label: "Set <code class=\"w3-codespan\">button</code> color to <strong>white</strong>", pattern: "button\\s*\\{[^}]*color\\s*:\\s*white", flags: "i", linePattern: "^\\s+color\\s*:\\s*white", lineFlags: "i" },
        { type: "regex", id: "hasBtnBorder", label: "Set <code class=\"w3-codespan\">button</code> border to <strong>none</strong>", pattern: "button\\s*\\{[^}]*border\\s*:\\s*none", flags: "i", linePattern: "^\\s+border\\s*:\\s*none", lineFlags: "i" },
        { type: "regex", id: "hasHover", label: "Add <code class=\"w3-codespan\">button:hover</code> with background-color <strong>#028a4e</strong>", pattern: "button:hover\\s*\\{[^}]*background-color\\s*:\\s*#028a4e", flags: "i", linePattern: "button:hover|^\\s+background-color\\s*:\\s*#028a4e", lineFlags: "i", lineScope: "button:hover\\s*\\{" },
        { type: "regex", id: "hasFocus", label: "Add <code class=\"w3-codespan\">input:focus</code> with outline <strong>2px solid #04AA6D</strong>", pattern: "input:focus\\s*\\{[^}]*outline\\s*:\\s*2px\\s+solid\\s+#04AA6D", flags: "i", linePattern: "input:focus|^\\s+outline\\s*:\\s*2px\\s+solid\\s+#04AA6D", lineFlags: "i", lineScope: "input:focus\\s*\\{" },
        { type: "regex", id: "hasFirstChild", label: "Add <code class=\"w3-codespan\">p:first-child</code> with font-weight <strong>bold</strong>", pattern: "p:first-child\\s*\\{[^}]*font-weight\\s*:\\s*bold", flags: "i", linePattern: "p:first-child|^\\s+font-weight\\s*:\\s*bold", lineFlags: "i", lineScope: "p:first-child\\s*\\{" }
      ],
      commonMistakes: [
        { pattern: "p:first-of-type", flags: "i", msg: "The challenge asks for <code class='w3-codespan'>:first-child</code>, not <code class='w3-codespan'>:first-of-type</code>. They behave differently when mixed element types are present." }
      ]
    }
  ]
};
