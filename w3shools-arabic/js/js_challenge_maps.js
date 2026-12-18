window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "maps_fruits",
      intro:
        "Inside the <code class='w3-codespan'>&lt;script&gt;</code> element, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Create a Map <code class='w3-codespan'>fruits</code> with three entries: <strong>\"apples\"</strong> 500, <strong>\"bananas\"</strong> 300 and <strong>\"oranges\"</strong> 200</li>" +
        "<li style='margin-top:8px'>Remove <strong>\"bananas\"</strong> with <code class='w3-codespan'>delete()</code></li>" +
        "<li style='margin-top:8px'>Use a <code class='w3-codespan'>for...of</code> loop to add each value in <code class='w3-codespan'>fruits</code> to <code class='w3-codespan'>total</code></li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The page should show: <strong>Size: 2, Total: 700</strong></p>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h2>JavaScript Maps</h2>\n" +
        "<p id=\"demo\"></p>\n" +
        "\n" +
        "<script>\n" +
        "let total = 0;\n" +
        "\n" +
        "// Step 1: create the Map\n" +
        "\n" +
        "// Step 2: remove an entry\n" +
        "\n" +
        "// Step 3: add up the values\n" +
        "\n" +
        "document.getElementById(\"demo\").innerHTML = \"Size: \" + fruits.size + \", Total: \" + total;\n" +
        "</script>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h2>JavaScript Maps</h2>\n" +
        "<p id=\"demo\"></p>\n" +
        "\n" +
        "<script>\n" +
        "let total = 0;\n" +
        "\n" +
        "// Step 1: create the Map\n" +
        "const fruits = new Map();\n" +
        "fruits.set(\"apples\", 500);\n" +
        "fruits.set(\"bananas\", 300);\n" +
        "fruits.set(\"oranges\", 200);\n" +
        "\n" +
        "// Step 2: remove an entry\n" +
        "fruits.delete(\"bananas\");\n" +
        "\n" +
        "// Step 3: add up the values\n" +
        "for (const x of fruits.values()) {\n" +
        "  total += x;\n" +
        "}\n" +
        "\n" +
        "document.getElementById(\"demo\").innerHTML = \"Size: \" + fruits.size + \", Total: \" + total;\n" +
        "</script>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasNewMap", label: "Create the Map <code class=\"w3-codespan\">fruits</code>", pattern: "^(?:(?!\\/\\/)[^\\n])*\\b(?:const|let)\\s+fruits\\s*=\\s*new\\s+Map\\s*\\(", flags: "m", linePattern: "\\b(?:const|let)\\s+fruits\\b", lineFlags: "", noInline: true },
        { type: "regex", id: "hasEntries", label: "Add apples (500), bananas (300) and oranges (200)", pattern: "^(?=[\\s\\S]*\\n(?:(?!\\/\\/)[^\\n])*(?:\\.set\\s*\\(|\\[)\\s*([\"'`])apples\\1\\s*,\\s*500\\s*[)\\]])(?=[\\s\\S]*\\n(?:(?!\\/\\/)[^\\n])*(?:\\.set\\s*\\(|\\[)\\s*([\"'`])bananas\\2\\s*,\\s*300\\s*[)\\]])(?=[\\s\\S]*\\n(?:(?!\\/\\/)[^\\n])*(?:\\.set\\s*\\(|\\[)\\s*([\"'`])oranges\\3\\s*,\\s*200\\s*[)\\]])", flags: "", linePattern: "\\.set\\s*\\(|^\\s*\\[\\s*[\"'`]", lineFlags: "", noInline: true },
        { type: "regex", id: "hasDelete", label: "Remove bananas with <code class=\"w3-codespan\">delete()</code>", pattern: "(?:\\.set\\s*\\(|\\[)\\s*[\"'`]bananas[\"'`][\\s\\S]*^(?:(?!\\/\\/)[^\\n])*\\bfruits\\.delete\\s*\\(\\s*([\"'`])bananas\\1\\s*\\)", flags: "m", linePattern: "\\.delete\\s*\\(", lineFlags: "", noInline: true },
        { type: "regex", id: "hasValuesLoop", label: "Add each value to <code class=\"w3-codespan\">total</code> with <code class=\"w3-codespan\">for...of</code>", pattern: "^(?:(?!\\/\\/)[^\\n])*\\bfor\\s*\\(\\s*(?:const|let)\\s+(?:(\\w+)\\s+of\\s+fruits\\.values\\s*\\(\\s*\\)\\s*\\)\\s*\\{?\\s*(?:\\/\\/[^\\n]*\\n\\s*)*total\\s*(?:\\+=|=\\s*total\\s*\\+)\\s*\\1\\b|\\[\\s*\\w*\\s*,\\s*(\\w+)\\s*\\]\\s+of\\s+fruits(?:\\.entries\\s*\\(\\s*\\))?\\s*\\)\\s*\\{?\\s*(?:\\/\\/[^\\n]*\\n\\s*)*total\\s*(?:\\+=|=\\s*total\\s*\\+)\\s*\\2\\b)|^(?:(?!\\/\\/)[^\\n])*\\b(?:const|let)\\s+([A-Za-z_$][\\w$]*)\\s*=\\s*fruits\\.values\\s*\\(\\s*\\)[\\s\\S]*^(?:(?!\\/\\/)[^\\n])*\\bfor\\s*\\(\\s*(?:const|let)\\s+(\\w+)\\s+of\\s+\\3\\s*\\)\\s*\\{?\\s*(?:\\/\\/[^\\n]*\\n\\s*)*total\\s*(?:\\+=|=\\s*total\\s*\\+)\\s*\\4\\b", flags: "m", linePattern: "\\bfor\\s*\\(|\\btotal\\s*\\+?=", lineFlags: "", noInline: true }
      ],
      commonMistakes: [
        { pattern: "\\bfruits\\.length\\b|\\bfruits\\.size\\s*\\(", flags: "", msg: "A Map has a <code class='w3-codespan'>size</code> property (no parentheses), not a <code class='w3-codespan'>length</code>." },
        { pattern: "\\bfruits\\[\\s*[\"'`]\\w+[\"'`]\\s*\\]\\s*=", flags: "", msg: "Use <code class='w3-codespan'>fruits.set(key, value)</code> to add entries to a Map, not square brackets." },
        { pattern: "\\bfruits\\.remove\\s*\\(", flags: "", msg: "Use <code class='w3-codespan'>delete()</code> to remove an entry from a Map." },
        { pattern: "\\bfor\\s*\\(\\s*(?:const|let|var)\\s+\\w+\\s+(?:of\\s+fruits\\s*\\)|in\\s+fruits\\b)", flags: "", msg: "A <code class='w3-codespan'>for...of</code> loop over <code class='w3-codespan'>fruits</code> gives [key, value] pairs. Loop over <code class='w3-codespan'>fruits.values()</code> to get just the values." }
      ]
    }
  ]
};
