window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "scope_levels",
      intro:
        "Inside the <code class='w3-codespan'>&lt;script&gt;</code> element, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Add <code class='w3-codespan'>\"use strict\"</code> at the top of the script</li>" +
        "<li style='margin-top:8px'>Declare a global variable <code class='w3-codespan'>text</code> with the value <strong>\"\"</strong></li>" +
        "<li style='margin-top:8px'>In <code class='w3-codespan'>showScope</code>, declare <code class='w3-codespan'>count</code> with the value <strong>1</strong></li>" +
        "<li style='margin-top:8px'>In the inner block, use <code class='w3-codespan'>let</code> to declare <code class='w3-codespan'>count</code> with the value <strong>2</strong></li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The page should show: <strong>Block: 2<br>Function: 1<br>Global: undefined</strong></p>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h2>JavaScript Scope</h2>\n" +
        "<p id=\"demo\"></p>\n" +
        "\n" +
        "<script>\n" +
        "// Step 1: turn on strict mode\n" +
        "\n" +
        "// Step 2: a global variable\n" +
        "\n" +
        "function showScope() {\n" +
        "  // Step 3: a function variable\n" +
        "\n" +
        "  {\n" +
        "    // Step 4: a block variable with the same name\n" +
        "\n" +
        "    text += \"Block: \" + count + \"<br>\";\n" +
        "  }\n" +
        "  text += \"Function: \" + count + \"<br>\";\n" +
        "}\n" +
        "\n" +
        "showScope();\n" +
        "text += \"Global: \" + typeof count;\n" +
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
        "<h2>JavaScript Scope</h2>\n" +
        "<p id=\"demo\"></p>\n" +
        "\n" +
        "<script>\n" +
        "// Step 1: turn on strict mode\n" +
        "\"use strict\";\n" +
        "\n" +
        "// Step 2: a global variable\n" +
        "let text = \"\";\n" +
        "\n" +
        "function showScope() {\n" +
        "  // Step 3: a function variable\n" +
        "  let count = 1;\n" +
        "\n" +
        "  {\n" +
        "    // Step 4: a block variable with the same name\n" +
        "    let count = 2;\n" +
        "    text += \"Block: \" + count + \"<br>\";\n" +
        "  }\n" +
        "  text += \"Function: \" + count + \"<br>\";\n" +
        "}\n" +
        "\n" +
        "showScope();\n" +
        "text += \"Global: \" + typeof count;\n" +
        "\n" +
        "document.getElementById(\"demo\").innerHTML = text;\n" +
        "</script>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasUseStrict", label: "Add <code class=\"w3-codespan\">\"use strict\"</code> at the top", pattern: "<script>\\s*(?:\\/\\/[^\\n]*\\n\\s*)*([\"'])use strict\\1", flags: "", linePattern: "([\"'])use strict\\1", lineFlags: "", noInline: true },
        { type: "regex", id: "hasGlobalText", label: "Declare the global variable <code class=\"w3-codespan\">text</code>", pattern: "^(?:(?!\\/\\/)[^\\n])*\\b(?:let|var)\\s+text\\s*=\\s*([\"'`])\\1(?=[\\s\\S]*\\bfunction\\s+showScope\\b)|^(?:let|var)\\s+text\\s*=\\s*([\"'`])\\2(?=[\\s\\S]*^\\s*showScope\\s*\\(\\s*\\))", flags: "m", linePattern: "\\b(?:let|var)\\s+text\\b", lineFlags: "", noInline: true },
        { type: "regex", id: "hasFunctionCount", label: "Declare <code class=\"w3-codespan\">count</code> = 1 in the function", pattern: "\\bfunction\\s+showScope\\s*\\(\\s*\\)\\s*\\{(?:[^{}]|\\{[^{}]*\\})*?^(?:(?!\\/\\/)[^{}\\n])*\\b(?:let|const|var)\\s+count\\s*=\\s*1\\b", flags: "m", linePattern: "\\b(?:let|const|var)\\s+count\\s*=\\s*1\\b", lineFlags: "", noInline: true },
        { type: "regex", id: "hasBlockCount", label: "Declare <code class=\"w3-codespan\">let count</code> = 2 in the inner block", pattern: "\\bfunction\\s+showScope\\s*\\(\\s*\\)\\s*\\{[^{}]*\\{(?:[^{}]*\\n)?(?:(?!\\/\\/)[^{}\\n])*\\b(?:let|const)\\s+count\\s*=\\s*2\\b", flags: "", linePattern: "\\b(?:let|const)\\s+count\\s*=\\s*2\\b", lineFlags: "", noInline: true }
      ],
      commonMistakes: [
        { pattern: "\\bvar\\s+count\\s*=\\s*2\\b", flags: "", msg: "Use <code class='w3-codespan'>let</code> in the inner block. A <code class='w3-codespan'>var</code> has no block scope, so it cannot create a separate variable inside the block." },
        { pattern: "\\bconst\\s+text\\b", flags: "", msg: "<code class='w3-codespan'>text</code> changes later (with <code class='w3-codespan'>+=</code>), so declare it with <code class='w3-codespan'>let</code>, not <code class='w3-codespan'>const</code>." },
        { pattern: "^\\s*`?use\\s+strict", flags: "m", msg: "The directive is a string in quotes: <code class='w3-codespan'>\"use strict\";</code>" },
        { pattern: "^\\s*count\\s*=\\s*[12]\\b", flags: "m", msg: "Declare <code class='w3-codespan'>count</code> with <code class='w3-codespan'>let</code>. In strict mode, you cannot use a variable that is not declared." }
      ]
    }
  ]
};
