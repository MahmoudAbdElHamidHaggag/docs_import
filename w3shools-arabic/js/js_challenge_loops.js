window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "loops_skip_four",
      intro:
        "Inside the <code class='w3-codespan'>&lt;script&gt;</code> element, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Write a <code class='w3-codespan'>for</code> loop that counts <code class='w3-codespan'>i</code> from <strong>1</strong> to <strong>10</strong></li>" +
        "<li style='margin-top:8px'>Inside the loop, use <code class='w3-codespan'>continue</code> to skip the number <strong>4</strong></li>" +
        "<li style='margin-top:8px'>Add each number and a space to <code class='w3-codespan'>text</code></li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The page should show: <strong>1 2 3 5 6 7 8 9 10</strong></p>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h2>Counting to 10</h2>\n" +
        "<p id=\"demo\"></p>\n" +
        "\n" +
        "<script>\n" +
        "let text = \"\";\n" +
        "\n" +
        "// Steps 1-3: the loop\n" +
        "\n" +
        "// Show the result\n" +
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
        "<h2>Counting to 10</h2>\n" +
        "<p id=\"demo\"></p>\n" +
        "\n" +
        "<script>\n" +
        "let text = \"\";\n" +
        "\n" +
        "// Steps 1-3: the loop\n" +
        "for (let i = 1; i <= 10; i++) {\n" +
        "  if (i === 4) {\n" +
        "    continue;\n" +
        "  }\n" +
        "  text += i + \" \";\n" +
        "}\n" +
        "\n" +
        "// Show the result\n" +
        "document.getElementById(\"demo\").innerHTML = text;\n" +
        "</script>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasFor", label: "A <code class=\"w3-codespan\">for</code> loop from 1 to 10", pattern: "^(?:(?!\\/\\/)[^\\n])*\\bfor\\s*\\(\\s*(?:let\\s+)?i\\s*=\\s*1\\s*;\\s*(?:i\\s*(?:<=\\s*10|<\\s*11)|10\\s*>=\\s*i|11\\s*>\\s*i)\\s*;\\s*(?:i\\s*\\+\\+|\\+\\+\\s*i|i\\s*\\+=\\s*1|i\\s*=\\s*i\\s*\\+\\s*1)\\s*\\)", flags: "m", linePattern: "\\bfor\\s*\\(", lineFlags: "", noInline: true },
        { type: "regex", id: "hasContinue", label: "Skip 4 with <code class=\"w3-codespan\">continue</code>", pattern: "^(?:(?!\\/\\/)[^\\n])*\\bif\\s*\\(\\s*(?:i\\s*===?\\s*4|4\\s*===?\\s*i)\\s*\\)\\s*\\{?\\s*continue\\b", flags: "m", linePattern: "\\bif\\s*\\(\\s*(?:i\\s*===?\\s*4|4\\s*===?\\s*i)\\b|\\bcontinue\\b", lineFlags: "", noInline: true },
        { type: "regex", id: "hasAddText", label: "Add each number and a space to <code class=\"w3-codespan\">text</code>", pattern: "^(?:(?!\\/\\/)[^\\n])*\\btext\\s*(?:(?:\\+=|=\\s*text\\s*\\+)\\s*(?:\\(?\\s*(?:i|String\\s*\\(\\s*i\\s*\\)|i\\.toString\\s*\\(\\s*\\))\\s*\\+\\s*[\"'`] +[\"'`]|[\"'`] +[\"'`]\\s*\\+\\s*i\\b|`\\$\\{\\s*i\\s*\\} +`|` +\\$\\{\\s*i\\s*\\}`)|=\\s*`\\$\\{\\s*text\\s*\\}\\$\\{\\s*i\\s*\\} +`)", flags: "m", linePattern: "\\btext\\s*(?:\\+=|=\\s*(?:text\\b|`))", lineFlags: "", noInline: true }
      ],
      commonMistakes: [
        { pattern: "\\bif\\s*\\(\\s*i\\s*===?\\s*4\\s*\\)\\s*\\{?\\s*break\\b", flags: "", msg: "<code class='w3-codespan'>break</code> ends the whole loop. Use <code class='w3-codespan'>continue</code> to skip only the number 4." },
        { pattern: "\\bif\\s*\\(\\s*i\\s*=\\s*4\\s*\\)", flags: "", msg: "Use <code class='w3-codespan'>===</code> to compare. One <code class='w3-codespan'>=</code> assigns a value." },
        { pattern: "\\bfor\\s*\\(\\s*(?:let\\s+)?i\\s*=\\s*1\\s*,", flags: "", msg: "Separate the three parts of a <code class='w3-codespan'>for</code> loop with semicolons (<code class='w3-codespan'>;</code>), not commas." },
        { pattern: "\\btext\\s*\\+=\\s*i\\s*;?\\s*$", flags: "m", msg: "Add a space after each number, so the numbers do not run together: <code class='w3-codespan'>i + \" \"</code>." },
        { pattern: "\\btext\\s*=\\s*(?:i\\b|`\\$\\{\\s*i\\s*\\})", flags: "", msg: "Use <code class='w3-codespan'>+=</code> to add to <code class='w3-codespan'>text</code>. One <code class='w3-codespan'>=</code> replaces the old text." }
      ]
    }
  ]
};
