window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "style_clean_code",
      intro:
        "Inside the <code class='w3-codespan'>&lt;script&gt;</code> element, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Declare <code class='w3-codespan'>cars</code> with <code class='w3-codespan'>const</code> and <code class='w3-codespan'>[ ]</code> instead of <code class='w3-codespan'>new Array()</code></li>" +
        "<li style='margin-top:8px'>Rename the function to the camelCase name <code class='w3-codespan'>carText</code></li>" +
        "<li style='margin-top:8px'>Fix the <code class='w3-codespan'>return</code> statement that is broken over two lines</li>" +
        "<li style='margin-top:8px'>Remove the unnecessary variable <code class='w3-codespan'>result</code>, and display <code class='w3-codespan'>carText(cars)</code> directly</li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The page should show: <strong>We have 3 cars</strong></p>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h2>Clean Code</h2>\n" +
        "<p id=\"demo\"></p>\n" +
        "\n" +
        "<script>\n" +
        "// Rewrite this code to follow the style guide\n" +
        "var Cars = new Array(\"Volvo\", \"Saab\", \"Fiat\");\n" +
        "\n" +
        "function car_text(list) {\n" +
        "  return\n" +
        "  \"We have \" + list.length + \" cars\";\n" +
        "}\n" +
        "\n" +
        "var result = car_text(Cars);\n" +
        "document.getElementById(\"demo\").innerHTML = result;\n" +
        "</script>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h2>Clean Code</h2>\n" +
        "<p id=\"demo\"></p>\n" +
        "\n" +
        "<script>\n" +
        "// Rewrite this code to follow the style guide\n" +
        "const cars = [\"Volvo\", \"Saab\", \"Fiat\"];\n" +
        "\n" +
        "function carText(list) {\n" +
        "  return \"We have \" + list.length + \" cars\";\n" +
        "}\n" +
        "\n" +
        "document.getElementById(\"demo\").innerHTML = carText(cars);\n" +
        "</script>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "constCars", label: "Declare <code class=\"w3-codespan\">const cars</code> with <code class=\"w3-codespan\">[ ]</code>", pattern: "^(?![\\s\\S]*(?:^|\\n)(?:(?!\\/\\/)[^\\n])*\\bnew\\s+Array\\b)[\\s\\S]*(?:^|\\n)(?:(?!\\/\\/)[^\\n])*\\bconst\\s+cars\\s*=\\s*\\[\\s*[\"'`]Volvo[\"'`]", flags: "", linePattern: "\\bconst\\s+cars\\b", lineFlags: "", noInline: true },
        { type: "regex", id: "camelFunction", label: "Name the function <code class=\"w3-codespan\">carText</code>", pattern: "^(?:(?!\\/\\/)[^\\n])*(?:\\bfunction\\s+carText\\s*\\(|\\b(?:const|let)\\s+carText\\s*=\\s*(?:function\\b|\\(?\\s*[\\w$]*\\s*\\)?\\s*=>))", flags: "m", linePattern: "\\bfunction\\s+carText\\b|\\bcarText\\s*=", lineFlags: "", noInline: true },
        { type: "regex", id: "returnOneLine", label: "Keep <code class=\"w3-codespan\">return</code> and its value on one line", pattern: "^(?![\\s\\S]*(?:^|\\n)(?:(?!\\/\\/)[^\\n])*\\breturn[ \\t]*\\r?(?:\\n|$))[\\s\\S]*(?:^|\\n)(?:(?!\\/\\/)[^\\n])*(?:\\breturn[ \\t]+[^\\s;]|\\bcarText\\s*=\\s*\\(?\\s*[\\w$]*\\s*\\)?\\s*=>\\s*[^\\s{])", flags: "", linePattern: "\\breturn\\b|\\bcarText\\s*=[^\\n]*=>", lineFlags: "", noInline: true },
        { type: "regex", id: "directOutput", label: "Display <code class=\"w3-codespan\">carText(cars)</code> without <code class=\"w3-codespan\">result</code>", pattern: "^(?![\\s\\S]*(?:^|\\n)(?:(?!\\/\\/)[^\\n])*\\b(?:var|let|const)\\s+result\\b)[\\s\\S]*(?:^|\\n)(?:(?!\\/\\/)[^\\n])*\\.(?:innerHTML|textContent|innerText)\\s*=\\s*carText\\s*\\(\\s*cars\\s*\\)", flags: "", linePattern: "carText\\s*\\(\\s*cars\\s*\\)", lineFlags: "", noInline: true }
      ],
      commonMistakes: [
        { pattern: "\\b(?:const|let)\\s+\\w+\\s*=\\s*new\\s+Array\\b", flags: "", msg: "Use an array literal <code class='w3-codespan'>[\"Volvo\", \"Saab\", \"Fiat\"]</code> instead of <code class='w3-codespan'>new Array()</code>." },
        { pattern: "\\b(?:const|let|var)\\s+Cars\\b", flags: "", msg: "Variable names start with a lower case letter. Name the array <code class='w3-codespan'>cars</code>." },
        { pattern: "\\bcarText\\s*\\(\\s*Cars\\b", flags: "", msg: "The array is now named <code class='w3-codespan'>cars</code> (lower case c). Pass <code class='w3-codespan'>cars</code> to the function." },
        { pattern: "^(?=[\\s\\S]*(?:\\bfunction\\s+carText\\b|\\bcarText\\s*=))(?=[\\s\\S]*\\bcar_text\\s*\\()", flags: "", msg: "You renamed the function. Also use the new name <code class='w3-codespan'>carText</code> where you call it." }
      ]
    }
  ]
};
