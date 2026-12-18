window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "table_styled",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Set <code class='w3-codespan'>table</code> border-collapse to <strong>collapse</strong> and width to <strong>100%</strong></li>" +
        "<li style='margin-top:8px'>Add borders: set <code class='w3-codespan'>th, td</code> border to <strong>1px solid lightgray</strong> and padding to <strong>12px</strong></li>" +
        "<li style='margin-top:8px'>Style the header: set <code class='w3-codespan'>th</code> background-color to <strong>#04AA6D</strong>, color to <strong>white</strong>, and text-align to <strong>left</strong></li>" +
        "<li style='margin-top:8px'>Add zebra stripes: set <code class='w3-codespan'>tr:nth-child(even)</code> background-color to <strong>#f2f2f2</strong></li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        "table {\n" +
        "  /* border-collapse, width */\n" +
        "}\n" +
        "\n" +
        "th, td {\n" +
        "  /* border, padding */\n" +
        "}\n" +
        "\n" +
        "th {\n" +
        "  /* background-color, color, text-align */\n" +
        "}\n" +
        "\n" +
        "tr:nth-child(even) {\n" +
        "  /* background-color */\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<table>\n" +
        "  <tr><th>Name</th><th>Age</th><th>City</th></tr>\n" +
        "  <tr><td>Alice</td><td>28</td><td>London</td></tr>\n" +
        "  <tr><td>Bob</td><td>34</td><td>Paris</td></tr>\n" +
        "  <tr><td>Carol</td><td>22</td><td>Berlin</td></tr>\n" +
        "  <tr><td>Dave</td><td>45</td><td>Madrid</td></tr>\n" +
        "</table>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        "table {\n" +
        "  border-collapse: collapse;\n" +
        "  width: 100%;\n" +
        "}\n" +
        "\n" +
        "th, td {\n" +
        "  border: 1px solid lightgray;\n" +
        "  padding: 12px;\n" +
        "}\n" +
        "\n" +
        "th {\n" +
        "  background-color: #04AA6D;\n" +
        "  color: white;\n" +
        "  text-align: left;\n" +
        "}\n" +
        "\n" +
        "tr:nth-child(even) {\n" +
        "  background-color: #f2f2f2;\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<table>\n" +
        "  <tr><th>Name</th><th>Age</th><th>City</th></tr>\n" +
        "  <tr><td>Alice</td><td>28</td><td>London</td></tr>\n" +
        "  <tr><td>Bob</td><td>34</td><td>Paris</td></tr>\n" +
        "  <tr><td>Carol</td><td>22</td><td>Berlin</td></tr>\n" +
        "  <tr><td>Dave</td><td>45</td><td>Madrid</td></tr>\n" +
        "</table>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasStyleTag", label: "Write CSS inside the <code class=\"w3-codespan\">&lt;style&gt;</code> tag", pattern: "<style>[\\s\\S]*?\\{[\\s\\S]*?</style>", flags: "i", linePattern: "</?style>", lineFlags: "i" },
        { type: "regex", id: "hasCollapse", label: "Set border-collapse to <strong>collapse</strong>", pattern: "table\\s*\\{[^}]*border-collapse\\s*:\\s*collapse", flags: "i", linePattern: "border-collapse\\s*:\\s*collapse", lineFlags: "i" },
        { type: "regex", id: "hasWidth", label: "Set table width to <strong>100%</strong>", pattern: "table\\s*\\{[^}]*width\\s*:\\s*100%", flags: "i", linePattern: "width\\s*:\\s*100%", lineFlags: "i" },
        { type: "regex", id: "hasBorder", label: "Set <code class=\"w3-codespan\">th, td</code> border to <strong>1px solid lightgray</strong>", pattern: "border\\s*:\\s*1px\\s+solid\\s+lightgray", flags: "i", linePattern: "border\\s*:\\s*1px\\s+solid\\s+lightgray", lineFlags: "i" },
        { type: "regex", id: "hasPad", label: "Set padding to <strong>12px</strong>", pattern: "padding\\s*:\\s*12px", flags: "i", linePattern: "padding\\s*:\\s*12px", lineFlags: "i" },
        { type: "regex", id: "hasThBg", label: "Set <code class=\"w3-codespan\">th</code> background-color to <strong>#04AA6D</strong>", pattern: "th\\s*\\{[^}]*background-color\\s*:\\s*#04AA6D", flags: "i", linePattern: "background-color\\s*:\\s*#04AA6D", lineFlags: "i" },
        { type: "regex", id: "hasThColor", label: "Set <code class=\"w3-codespan\">th</code> color to <strong>white</strong>", pattern: "th\\s*\\{[^}]*color\\s*:\\s*white", flags: "i", linePattern: "color\\s*:\\s*white", lineFlags: "i" },
        { type: "regex", id: "hasThAlign", label: "Set text-align to <strong>left</strong>", pattern: "th\\s*\\{[^}]*text-align\\s*:\\s*left", flags: "i", linePattern: "text-align\\s*:\\s*left", lineFlags: "i" },
        { type: "regex", id: "hasZebra", label: "Set <code class=\"w3-codespan\">tr:nth-child(even)</code> background-color to <strong>#f2f2f2</strong>", pattern: "tr:nth-child\\(even\\)\\s*\\{[^}]*background-color\\s*:\\s*#f2f2f2", flags: "i", linePattern: "background-color\\s*:\\s*#f2f2f2", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "border-collapse\\s*:\\s*separate", flags: "i", msg: "Use <code class='w3-codespan'>border-collapse: collapse</code> to merge cell borders into single lines. <code class='w3-codespan'>separate</code> keeps double borders." }
      ]
    }
  ]
};
