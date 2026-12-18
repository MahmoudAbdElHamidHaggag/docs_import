window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "errors_try_catch",
      intro:
        "Inside the <code class='w3-codespan'>&lt;script&gt;</code> element, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>In a <code class='w3-codespan'>try</code> block, check if <code class='w3-codespan'>x</code> is over <strong>10</strong></li>" +
        "<li style='margin-top:8px'>If so, throw a <code class='w3-codespan'>new Error()</code> with the message <strong>\"x is too high\"</strong></li>" +
        "<li style='margin-top:8px'>In a <code class='w3-codespan'>catch</code> block, put the error's <code class='w3-codespan'>name</code> and <code class='w3-codespan'>message</code> in <code class='w3-codespan'>text</code></li>" +
        "<li style='margin-top:8px'>In a <code class='w3-codespan'>finally</code> block, add <strong>\"&lt;br&gt;Check done\"</strong> to <code class='w3-codespan'>text</code></li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The page should show: <strong>Error: x is too high<br>Check done</strong></p>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h2>JavaScript Errors</h2>\n" +
        "<p id=\"demo\"></p>\n" +
        "\n" +
        "<script>\n" +
        "let x = 15;\n" +
        "let text = \"\";\n" +
        "\n" +
        "// Steps 1 to 4: try, throw, catch and finally\n" +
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
        "<h2>JavaScript Errors</h2>\n" +
        "<p id=\"demo\"></p>\n" +
        "\n" +
        "<script>\n" +
        "let x = 15;\n" +
        "let text = \"\";\n" +
        "\n" +
        "// Steps 1 to 4: try, throw, catch and finally\n" +
        "try {\n" +
        "  if (x > 10) {\n" +
        "    throw new Error(\"x is too high\");\n" +
        "  }\n" +
        "} catch (err) {\n" +
        "  text = err.name + \": \" + err.message;\n" +
        "} finally {\n" +
        "  text += \"<br>Check done\";\n" +
        "}\n" +
        "\n" +
        "document.getElementById(\"demo\").innerHTML = text;\n" +
        "</script>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasTryIf", label: "Check <code class=\"w3-codespan\">x</code> inside a <code class=\"w3-codespan\">try</code> block", pattern: "^(?:(?!\\/\\/)[^\\n])*\\btry\\s*\\{(?:\\s*\\/\\/[^\\n]*\\n)*\\s*if\\s*\\(\\s*(?:x\\s*>\\s*10|10\\s*<\\s*x)\\s*\\)", flags: "m", linePattern: "\\btry\\s*\\{|\\bif\\s*\\(", lineFlags: "", noInline: true },
        { type: "regex", id: "hasThrow", label: "Throw an <code class=\"w3-codespan\">Error</code> with the message", pattern: "^(?:(?!\\/\\/)[^\\n])*\\bthrow\\s+(?:new\\s+)?Error\\s*\\(\\s*([\"'`])x is too high\\1\\s*\\)", flags: "m", linePattern: "\\bthrow\\b", lineFlags: "", noInline: true },
        { type: "regex", id: "hasCatch", label: "Put the error's <code class=\"w3-codespan\">name</code> and <code class=\"w3-codespan\">message</code> in <code class=\"w3-codespan\">text</code>", pattern: "^(?:(?!\\/\\/)[^\\n])*\\bcatch\\s*\\(\\s*(\\w+)\\s*\\)\\s*\\{(?:\\s*\\/\\/[^\\n]*\\n)*\\s*text\\s*\\+?=\\s*(?:\\1\\.name\\s*\\+\\s*([\"'`]):\\s\\2\\s*\\+\\s*\\1\\.message\\b|`\\$\\{\\s*\\1\\.name\\s*\\}:\\s\\$\\{\\s*\\1\\.message\\s*\\}`)", flags: "m", linePattern: "\\bcatch\\b|\\.message\\b", lineFlags: "", noInline: true },
        { type: "regex", id: "hasFinally", label: "Add <strong>\"&lt;br&gt;Check done\"</strong> in <code class=\"w3-codespan\">finally</code>", pattern: "^(?:(?!\\/\\/)[^\\n])*\\bfinally\\s*\\{(?:\\s*\\/\\/[^\\n]*\\n)*\\s*text\\s*(?:\\+=|=\\s*text\\s*\\+)\\s*([\"'`])<br>Check done\\1", flags: "m", linePattern: "\\bfinally\\b|Check done", lineFlags: "", noInline: true }
      ],
      commonMistakes: [
        { pattern: "\\bcatch\\s*\\{", flags: "", msg: "Write <code class='w3-codespan'>catch (err)</code> with a parameter, so you can use <code class='w3-codespan'>err.name</code> and <code class='w3-codespan'>err.message</code>." },
        { pattern: "^(?:(?!\\/\\/)[^\\n])*\\bthrow\\s+[\"'`]", flags: "m", msg: "Throw an Error object: use <code class='w3-codespan'>new Error()</code> with the message inside the parentheses. A thrown string has no <code class='w3-codespan'>name</code> or <code class='w3-codespan'>message</code> property." },
        { pattern: "\\b\\w+\\.(?:msg|text|description)\\b", flags: "", msg: "The error text is in the <code class='w3-codespan'>message</code> property." },
        { pattern: "\\btext\\s*\\+?=\\s*(?:String\\s*\\(\\s*\\w+\\s*\\)|\\w+\\.toString\\s*\\(\\s*\\)|\\w+\\s*;|`\\$\\{\\s*\\w+\\s*\\}`)", flags: "", msg: "Use the error's <code class='w3-codespan'>name</code> and <code class='w3-codespan'>message</code> properties, with <strong>\": \"</strong> between them." }
      ]
    }
  ]
};
