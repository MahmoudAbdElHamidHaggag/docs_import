window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "iterations_generator",
      intro:
        "Inside the <code class='w3-codespan'>&lt;script&gt;</code> element, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Write a generator function <code class='w3-codespan'>colors</code> that yields <strong>\"red\"</strong>, <strong>\"green\"</strong> and <strong>\"blue\"</strong></li>" +
        "<li style='margin-top:8px'>Store the first value of <code class='w3-codespan'>myColors</code> in <code class='w3-codespan'>first</code>, using <code class='w3-codespan'>next()</code></li>" +
        "<li style='margin-top:8px'>Loop over the rest of <code class='w3-codespan'>myColors</code> with <code class='w3-codespan'>for...of</code>, and add each color and a space to <code class='w3-codespan'>text</code></li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The page should show: <strong>First: red<br>Rest: green blue</strong></p>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h2>JavaScript Generators</h2>\n" +
        "<p id=\"demo\"></p>\n" +
        "\n" +
        "<script>\n" +
        "let text = \"\";\n" +
        "\n" +
        "// Step 1: the generator function\n" +
        "\n" +
        "const myColors = colors();\n" +
        "\n" +
        "// Step 2: get the first value\n" +
        "\n" +
        "// Step 3: loop over the rest\n" +
        "\n" +
        "document.getElementById(\"demo\").innerHTML = \"First: \" + first + \"<br>Rest: \" + text;\n" +
        "</script>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h2>JavaScript Generators</h2>\n" +
        "<p id=\"demo\"></p>\n" +
        "\n" +
        "<script>\n" +
        "let text = \"\";\n" +
        "\n" +
        "// Step 1: the generator function\n" +
        "function* colors() {\n" +
        "  yield \"red\";\n" +
        "  yield \"green\";\n" +
        "  yield \"blue\";\n" +
        "}\n" +
        "\n" +
        "const myColors = colors();\n" +
        "\n" +
        "// Step 2: get the first value\n" +
        "let first = myColors.next().value;\n" +
        "\n" +
        "// Step 3: loop over the rest\n" +
        "for (const color of myColors) {\n" +
        "  text += color + \" \";\n" +
        "}\n" +
        "\n" +
        "document.getElementById(\"demo\").innerHTML = \"First: \" + first + \"<br>Rest: \" + text;\n" +
        "</script>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasGeneratorFunction", label: "Write the generator function <code class=\"w3-codespan\">colors</code>", pattern: "^(?:(?!\\/\\/)[^\\n])*(?:\\bfunction\\s*\\*\\s*colors\\s*\\(|\\bcolors\\s*=\\s*function\\s*\\*\\s*\\w*\\s*\\()", flags: "m", linePattern: "\\bfunction\\s*\\*", lineFlags: "", noInline: true },
        { type: "regex", id: "hasYields", label: "Yield <strong>\"red\"</strong>, <strong>\"green\"</strong> and <strong>\"blue\"</strong>", pattern: "^(?:(?!\\/\\/)[^\\n])*\\byield\\s+([\"'`])red\\1(?:(?:(?!\\/\\/)[^\\n])*?|[\\s\\S]*?^(?:(?!\\/\\/)[^\\n])*)\\byield\\s+([\"'`])green\\2(?:(?:(?!\\/\\/)[^\\n])*?|[\\s\\S]*?^(?:(?!\\/\\/)[^\\n])*)\\byield\\s+([\"'`])blue\\3|^(?:(?!\\/\\/)[^\\n])*\\byield\\s*\\*\\s*\\[\\s*([\"'`])red\\4\\s*,\\s*([\"'`])green\\5\\s*,\\s*([\"'`])blue\\6\\s*,?\\s*\\]", flags: "m", linePattern: "\\byield\\b", lineFlags: "", noInline: true },
        { type: "regex", id: "hasNextValue", label: "Store the first value in <code class=\"w3-codespan\">first</code>", pattern: "^(?:(?!\\/\\/)[^\\n])*\\b(?:let|const)\\s+(?:first\\s*=\\s*myColors\\.next\\s*\\(\\s*\\)\\.value\\b|\\{\\s*value\\s*:\\s*first\\s*\\}\\s*=\\s*myColors\\.next\\s*\\(\\s*\\)|([A-Za-z_$][\\w$]*)\\s*=\\s*myColors\\.next\\s*\\(\\s*\\)[\\s\\S]*^(?:(?!\\/\\/)[^\\n])*\\b(?:let|const)\\s+first\\s*=\\s*\\1\\.value\\b)", flags: "m", linePattern: "\\.next\\s*\\(", lineFlags: "", noInline: true },
        { type: "regex", id: "hasForOf", label: "Add the rest to <code class=\"w3-codespan\">text</code> with <code class=\"w3-codespan\">for...of</code>", pattern: "^(?:(?!\\/\\/)[^\\n])*\\bfor\\s*\\(\\s*(?:const|let)\\s+(\\w+)\\s+of\\s+myColors\\s*\\)\\s*\\{?\\s*(?:\\/\\/[^\\n]*\\n\\s*)*text\\s*(?:\\+=|=\\s*text\\s*\\+)[^\\n;]*\\b\\1\\b", flags: "m", linePattern: "\\bfor\\s*\\(|\\btext\\s*\\+?=", lineFlags: "", noInline: true }
      ],
      commonMistakes: [
        { pattern: "\\bfunction\\s+colors\\s*\\(", flags: "", msg: "A generator function needs a star: <code class='w3-codespan'>function* colors()</code>." },
        { pattern: "\\breturn\\s+[\"'`](?:red|green|blue)[\"'`]", flags: "", msg: "Use <code class='w3-codespan'>yield</code>, not <code class='w3-codespan'>return</code>. A return ends the generator." },
        { pattern: "\\bfirst\\s*=\\s*myColors\\.next\\s*\\(\\s*\\)\\s*;?\\s*$", flags: "m", msg: "<code class='w3-codespan'>next()</code> returns an object like <code class='w3-codespan'>{value: \"red\", done: false}</code>. Use its <code class='w3-codespan'>value</code> property to get the color." },
        { pattern: "\\bfor\\s*\\([^)]*\\bof\\s+colors\\s*\\(", flags: "", msg: "Loop over <code class='w3-codespan'>myColors</code>. Calling <code class='w3-codespan'>colors()</code> again makes a new generator that starts from \"red\"." }
      ]
    }
  ]
};
