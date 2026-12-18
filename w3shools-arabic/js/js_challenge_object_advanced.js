window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "object_advanced_car",
      intro:
        "Inside the <code class='w3-codespan'>&lt;script&gt;</code> element, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Add a getter <code class='w3-codespan'>description</code> to <code class='w3-codespan'>car</code> that returns the brand and the model</li>" +
        "<li style='margin-top:8px'>Protect <code class='w3-codespan'>car</code> with <code class='w3-codespan'>Object.freeze()</code>, before the line that changes the year</li>" +
        "<li style='margin-top:8px'>Loop through <code class='w3-codespan'>Object.entries(car)</code>. Add each key and value to <code class='w3-codespan'>text</code>, with a <code class='w3-codespan'>&lt;br&gt;</code> after each</li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The page should show:<br><strong>brand: Volvo<br>model: EX90<br>year: 2024<br>description: Volvo EX90</strong></p>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h2>Advanced Objects</h2>\n" +
        "<p id=\"demo\"></p>\n" +
        "\n" +
        "<script>\n" +
        "const car = {\n" +
        "  brand: \"Volvo\",\n" +
        "  model: \"EX90\",\n" +
        "  year: 2024,\n" +
        "  // Step 1: add a getter here\n" +
        "};\n" +
        "\n" +
        "// Step 2: protect the object\n" +
        "\n" +
        "// This line tries to change the year\n" +
        "car.year = 2030;\n" +
        "\n" +
        "let text = \"\";\n" +
        "// Step 3: loop through the entries\n" +
        "\n" +
        "document.getElementById(\"demo\").innerHTML = text;\n" +
        "</script>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h2>Advanced Objects</h2>\n" +
        "<p id=\"demo\"></p>\n" +
        "\n" +
        "<script>\n" +
        "const car = {\n" +
        "  brand: \"Volvo\",\n" +
        "  model: \"EX90\",\n" +
        "  year: 2024,\n" +
        "  // Step 1: add a getter here\n" +
        "  get description() {\n" +
        "    return this.brand + \" \" + this.model;\n" +
        "  }\n" +
        "};\n" +
        "\n" +
        "// Step 2: protect the object\n" +
        "Object.freeze(car);\n" +
        "\n" +
        "// This line tries to change the year\n" +
        "car.year = 2030;\n" +
        "\n" +
        "let text = \"\";\n" +
        "// Step 3: loop through the entries\n" +
        "for (let [key, value] of Object.entries(car)) {\n" +
        "  text += key + \": \" + value + \"<br>\";\n" +
        "}\n" +
        "\n" +
        "document.getElementById(\"demo\").innerHTML = text;\n" +
        "</script>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasGetter", label: "Add the getter <code class=\"w3-codespan\">description</code>", pattern: "^(?:(?!\\/\\/)[^\\n])*\\bget\\s+description\\s*\\(\\s*\\)\\s*\\{\\s*return\\b[^;]*?\\b(?:this|car)\\.brand\\b[^;]*?\\b(?:this|car)\\.model\\b", flags: "m", linePattern: "\\bget\\s+description\\b|\\breturn\\b[^\\n]*\\b(?:this|car)\\.brand\\b", lineFlags: "", noInline: true },
        { type: "regex", id: "hasFreeze", label: "Freeze <code class=\"w3-codespan\">car</code> before the year changes", pattern: "^(?:(?!\\/\\/)[^\\n])*\\bObject\\.freeze\\s*\\(\\s*(?:car\\s*\\)|\\{)[\\s\\S]*^\\s*car\\.year\\s*=\\s*2030\\b", flags: "m", linePattern: "\\bObject\\.freeze\\s*\\(", lineFlags: "", noInline: true },
        { type: "regex", id: "hasEntries", label: "Loop through <code class=\"w3-codespan\">Object.entries(car)</code>", pattern: "^(?:(?!\\/\\/)[^\\n])*\\bObject\\.entries\\s*\\(\\s*car\\s*\\)", flags: "m", linePattern: "\\bObject\\.entries\\s*\\(", lineFlags: "", noInline: true },
        { type: "regex", id: "hasAddText", label: "Add each key and value to <code class=\"w3-codespan\">text</code>", pattern: "^(?:(?!\\/\\/)[^\\n])*\\btext\\s*(?:\\+=|=\\s*text\\s*\\+)[^;]*?<br\\s*\\/?>", flags: "m", linePattern: "\\btext\\s*(?:\\+=|=\\s*text\\b)", lineFlags: "", noInline: true }
      ],
      commonMistakes: [
        { pattern: "\\bget\\s+description\\s*\\(\\s*\\)\\s*\\{\\s*(?:this|car)\\.", flags: "", msg: "A getter must give back a value. Start the line with <code class='w3-codespan'>return</code>." },
        { pattern: "\\bObject\\.seal\\s*\\(", flags: "", msg: "<code class='w3-codespan'>Object.seal()</code> still allows changing property values. Use <code class='w3-codespan'>Object.freeze()</code> to prevent all changes." },
        { pattern: "\\bcar\\.year\\s*=\\s*2030[\\s\\S]*\\bObject\\.freeze\\s*\\(", flags: "", msg: "Freeze the object <strong>before</strong> the line <code class='w3-codespan'>car.year = 2030;</code>, or the year still changes." },
        { pattern: "\\]\\s+in\\s+Object\\.entries\\b", flags: "", msg: "<code class='w3-codespan'>Object.entries()</code> returns an array. Loop through it with <code class='w3-codespan'>for...of</code>, not <code class='w3-codespan'>for...in</code>." }
      ]
    }
  ]
};
