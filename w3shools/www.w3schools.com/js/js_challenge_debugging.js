window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "debugging_fix_total",
      intro:
        "Inside the <code class='w3-codespan'>&lt;script&gt;</code> element, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>The page is empty. Fix the misspelled name <code class='w3-codespan'>mesage</code> in the last line</li>" +
        "<li style='margin-top:8px'>Change the <code class='w3-codespan'>if</code> condition to the strict comparison <code class='w3-codespan'>===</code></li>" +
        "<li style='margin-top:8px'>Add the type of <code class='w3-codespan'>total</code> to the output, with <code class='w3-codespan'>typeof</code></li>" +
        "<li style='margin-top:8px'>Convert the string <code class='w3-codespan'>shipping</code> to a number with <code class='w3-codespan'>Number()</code></li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The page should show: <strong>Correct total: 25 (number)</strong></p>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h2>Debug the Total</h2>\n" +
        "<p id=\"demo\"></p>\n" +
        "\n" +
        "<script>\n" +
        "// This code has bugs. Follow the steps to fix them.\n" +
        "let price = 20;\n" +
        "let shipping = \"5\";\n" +
        "let total = price + shipping;\n" +
        "\n" +
        "let message = \"\";\n" +
        "if (total = 25) {\n" +
        "  message = \"Correct total\";\n" +
        "} else {\n" +
        "  message = \"Wrong total\";\n" +
        "}\n" +
        "\n" +
        "document.getElementById(\"demo\").innerHTML = mesage + \": \" + total;\n" +
        "</script>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h2>Debug the Total</h2>\n" +
        "<p id=\"demo\"></p>\n" +
        "\n" +
        "<script>\n" +
        "// This code has bugs. Follow the steps to fix them.\n" +
        "let price = 20;\n" +
        "let shipping = \"5\";\n" +
        "let total = price + Number(shipping);\n" +
        "\n" +
        "let message = \"\";\n" +
        "if (total === 25) {\n" +
        "  message = \"Correct total\";\n" +
        "} else {\n" +
        "  message = \"Wrong total\";\n" +
        "}\n" +
        "\n" +
        "document.getElementById(\"demo\").innerHTML = message + \": \" + total + \" (\" + typeof total + \")\";\n" +
        "</script>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "fixName", label: "Fix the name <code class=\"w3-codespan\">message</code>", pattern: "^(?![\\s\\S]*(?:^|\\n)(?:(?!\\/\\/)[^\\n])*\\bmesage\\b)[\\s\\S]*(?:^|\\n)(?:(?!\\/\\/)[^\\n])*(?:[=+(,:?]\\s*|\\$\\{\\s*)message\\b(?!\\s*=(?!=))", flags: "", linePattern: "\\bmessage\\b(?!\\s*=(?!=))", lineFlags: "", noInline: true },
        { type: "regex", id: "strictCompare", label: "Compare with <code class=\"w3-codespan\">===</code>", pattern: "^(?![\\s\\S]*(?:^|\\n)(?:(?!\\/\\/)[^\\n])*\\btotal\\s*=(?!=)\\s*25\\b)[\\s\\S]*(?:^|\\n)(?:(?!\\/\\/)[^\\n])*(?:\\btotal\\s*===\\s*25\\b|\\b25\\s*===\\s*total\\b)", flags: "", linePattern: "===\\s*25\\b|\\b25\\s*===", lineFlags: "", noInline: true },
        { type: "regex", id: "showType", label: "Show <code class=\"w3-codespan\">typeof total</code>", pattern: "^(?:(?!\\/\\/)[^\\n])*\\btypeof\\s*\\(?\\s*total\\b", flags: "m", linePattern: "\\btypeof\\b", lineFlags: "", noInline: true },
        { type: "regex", id: "convertNumber", label: "Convert <code class=\"w3-codespan\">shipping</code> to a number", pattern: "^(?:(?!\\/\\/)[^\\n])*(?:\\b(?:Number|parseInt|parseFloat)\\s*\\(\\s*(?:shipping\\b|[\"'`]5[\"'`])|[=(+,]\\s*\\+\\s*shipping\\b)", flags: "m", linePattern: "\\b(?:Number|parseInt|parseFloat)\\s*\\(|\\+\\s*\\+\\s*shipping\\b", lineFlags: "", noInline: true }
      ],
      commonMistakes: [
        { pattern: "^(?:(?!\\/\\/)[^\\n])*(?:\\btotal\\s*==\\s*25\\b|\\b25\\s*==\\s*total\\b)", flags: "m", msg: "Use the strict comparison operator <code class='w3-codespan'>===</code>, not <code class='w3-codespan'>==</code>." },
        { pattern: "\\b(?:let|const)\\s+shipping\\s*=\\s*5\\b", flags: "", msg: "Keep <code class='w3-codespan'>shipping</code> as the string \"5\", and convert it with <code class='w3-codespan'>Number(shipping)</code>." },
        { pattern: "\\bnumber\\s*\\(\\s*shipping\\b", flags: "", msg: "JavaScript is case-sensitive. Write <code class='w3-codespan'>Number()</code> with a capital N." },
        { pattern: "\\btypeOf\\b", flags: "", msg: "The operator is <code class='w3-codespan'>typeof</code>, all in lower case." }
      ]
    }
  ]
};
