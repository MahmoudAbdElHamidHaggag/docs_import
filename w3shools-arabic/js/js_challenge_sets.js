window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "sets_colors",
      intro:
        "Inside the <code class='w3-codespan'>&lt;script&gt;</code> element, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Create a Set <code class='w3-codespan'>colors</code> from the array <code class='w3-codespan'>[\"red\", \"green\", \"red\", \"blue\"]</code></li>" +
        "<li style='margin-top:8px'>Add <strong>\"yellow\"</strong> to <code class='w3-codespan'>colors</code> with <code class='w3-codespan'>add()</code></li>" +
        "<li style='margin-top:8px'>Create <code class='w3-codespan'>common</code> with the colors in both <code class='w3-codespan'>colors</code> and <code class='w3-codespan'>warm</code>, using <code class='w3-codespan'>intersection()</code></li>" +
        "<li style='margin-top:8px'>Add each value in <code class='w3-codespan'>common</code> and a space to <code class='w3-codespan'>text</code>, using <code class='w3-codespan'>for...of</code></li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The page should show: <strong>4 colors. Warm: red yellow</strong></p>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h2>JavaScript Sets</h2>\n" +
        "<p id=\"demo\"></p>\n" +
        "\n" +
        "<script>\n" +
        "const warm = new Set([\"red\", \"yellow\", \"orange\"]);\n" +
        "let text = \"\";\n" +
        "\n" +
        "// Step 1: create the colors Set\n" +
        "\n" +
        "// Step 2: add a color\n" +
        "\n" +
        "// Step 3: the colors in both sets\n" +
        "\n" +
        "// Step 4: list the common colors\n" +
        "\n" +
        "document.getElementById(\"demo\").innerHTML = colors.size + \" colors. Warm: \" + text;\n" +
        "</script>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h2>JavaScript Sets</h2>\n" +
        "<p id=\"demo\"></p>\n" +
        "\n" +
        "<script>\n" +
        "const warm = new Set([\"red\", \"yellow\", \"orange\"]);\n" +
        "let text = \"\";\n" +
        "\n" +
        "// Step 1: create the colors Set\n" +
        "const colors = new Set([\"red\", \"green\", \"red\", \"blue\"]);\n" +
        "\n" +
        "// Step 2: add a color\n" +
        "colors.add(\"yellow\");\n" +
        "\n" +
        "// Step 3: the colors in both sets\n" +
        "const common = colors.intersection(warm);\n" +
        "\n" +
        "// Step 4: list the common colors\n" +
        "for (const x of common) {\n" +
        "  text += x + \" \";\n" +
        "}\n" +
        "\n" +
        "document.getElementById(\"demo\").innerHTML = colors.size + \" colors. Warm: \" + text;\n" +
        "</script>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasColorsSet", label: "Create the Set <code class=\"w3-codespan\">colors</code>", pattern: "^(?:(?!\\/\\/)[^\\n])*\\b(?:const|let)\\s+colors\\s*=\\s*new\\s+Set\\s*\\(\\s*\\[\\s*([\"'`])red\\1\\s*,\\s*([\"'`])green\\2\\s*,\\s*([\"'`])red\\3\\s*,\\s*([\"'`])blue\\4\\s*,?\\s*\\]\\s*\\)|^(?:(?!\\/\\/)[^\\n])*\\b(?:const|let)\\s+([A-Za-z_$][\\w$]*)\\s*=\\s*\\[\\s*([\"'`])red\\6\\s*,\\s*([\"'`])green\\7\\s*,\\s*([\"'`])red\\8\\s*,\\s*([\"'`])blue\\9\\s*,?\\s*\\][\\s\\S]*^(?:(?!\\/\\/)[^\\n])*\\b(?:const|let)\\s+colors\\s*=\\s*new\\s+Set\\s*\\(\\s*\\5\\s*\\)", flags: "m", linePattern: "\\b(?:const|let)\\s+colors\\b", lineFlags: "", noInline: true },
        { type: "regex", id: "hasAdd", label: "Add <strong>\"yellow\"</strong> with <code class=\"w3-codespan\">add()</code>", pattern: "^(?:(?!\\/\\/)[^\\n])*\\bcolors\\.add\\s*\\(\\s*([\"'`])yellow\\1\\s*\\)", flags: "m", linePattern: "\\.add\\s*\\(", lineFlags: "", noInline: true },
        { type: "regex", id: "hasIntersection", label: "Create <code class=\"w3-codespan\">common</code> with <code class=\"w3-codespan\">intersection()</code>", pattern: "^(?:(?!\\/\\/)[^\\n])*\\b(?:const|let)\\s+common\\s*=\\s*(?:colors\\.intersection\\s*\\(\\s*warm\\s*\\)|warm\\.intersection\\s*\\(\\s*colors\\s*\\))", flags: "m", linePattern: "\\.intersection\\s*\\(", lineFlags: "", noInline: true },
        { type: "regex", id: "hasForOf", label: "Add each value to <code class=\"w3-codespan\">text</code> with <code class=\"w3-codespan\">for...of</code>", pattern: "^(?:(?!\\/\\/)[^\\n])*\\bfor\\s*\\(\\s*(?:const|let)\\s+(\\w+)\\s+of\\s+common(?:\\.values\\s*\\(\\s*\\))?\\s*\\)\\s*\\{?\\s*(?:\\/\\/[^\\n]*\\n\\s*)*text\\s*(?:\\+=|=\\s*text\\s*\\+)[^\\n;]*\\b\\1\\b", flags: "m", linePattern: "\\bfor\\s*\\(|\\btext\\s*\\+?=", lineFlags: "", noInline: true }
      ],
      commonMistakes: [
        { pattern: "\\bcolors\\.length\\b|\\bcolors\\.size\\s*\\(", flags: "", msg: "A Set has a <code class='w3-codespan'>size</code> property (no parentheses), not a <code class='w3-codespan'>length</code>." },
        { pattern: "\\bcolors\\.push\\s*\\(", flags: "", msg: "Sets use <code class='w3-codespan'>add()</code>, not <code class='w3-codespan'>push()</code>." },
        { pattern: "\\.intersect\\s*\\(", flags: "", msg: "The method name is <code class='w3-codespan'>intersection()</code>." },
        { pattern: "\\bfor\\s*\\([^)]*\\bin\\s+common\\b", flags: "", msg: "Use <code class='w3-codespan'>for...of</code> (not <code class='w3-codespan'>for...in</code>) to loop over the values of a Set." }
      ]
    }
  ]
};
