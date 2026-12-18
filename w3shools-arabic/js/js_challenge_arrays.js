window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "arrays_sort_filter",
      intro:
        "Inside the <code class='w3-codespan'>&lt;script&gt;</code> element, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Create an array <code class='w3-codespan'>points</code> with <strong>40, 100, 1, 5, 25</strong></li>" +
        "<li style='margin-top:8px'>Add <strong>10</strong> to the end with <code class='w3-codespan'>push()</code></li>" +
        "<li style='margin-top:8px'>Sort <code class='w3-codespan'>points</code> numerically with <code class='w3-codespan'>sort()</code> and a compare function</li>" +
        "<li style='margin-top:8px'>Create <code class='w3-codespan'>over20</code> with <code class='w3-codespan'>filter()</code>, keeping the values over <strong>20</strong></li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The page should show: <strong>All: 1, 5, 10, 25, 40, 100<br>Over 20: 25, 40, 100</strong></p>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h2>JavaScript Arrays</h2>\n" +
        "<p id=\"demo\"></p>\n" +
        "\n" +
        "<script>\n" +
        "// Step 1: create the array\n" +
        "\n" +
        "// Step 2: add a number\n" +
        "\n" +
        "// Step 3: sort the numbers\n" +
        "\n" +
        "// Step 4: keep the numbers over 20\n" +
        "\n" +
        "document.getElementById(\"demo\").innerHTML = \"All: \" + points.join(\", \") + \"<br>Over 20: \" + over20.join(\", \");\n" +
        "</script>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h2>JavaScript Arrays</h2>\n" +
        "<p id=\"demo\"></p>\n" +
        "\n" +
        "<script>\n" +
        "// Step 1: create the array\n" +
        "const points = [40, 100, 1, 5, 25];\n" +
        "\n" +
        "// Step 2: add a number\n" +
        "points.push(10);\n" +
        "\n" +
        "// Step 3: sort the numbers\n" +
        "points.sort(function(a, b){return a - b});\n" +
        "\n" +
        "// Step 4: keep the numbers over 20\n" +
        "const over20 = points.filter(function(value){return value > 20});\n" +
        "\n" +
        "document.getElementById(\"demo\").innerHTML = \"All: \" + points.join(\", \") + \"<br>Over 20: \" + over20.join(\", \");\n" +
        "</script>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasArray", label: "Create the array <code class=\"w3-codespan\">points</code>", pattern: "^(?:(?!\\/\\/)[^\\n])*\\b(?:const|let)\\s+points\\s*=\\s*(?:\\[\\s*40\\s*,\\s*100\\s*,\\s*1\\s*,\\s*5\\s*,\\s*25\\s*,?\\s*\\]|new\\s+Array\\s*\\(\\s*40\\s*,\\s*100\\s*,\\s*1\\s*,\\s*5\\s*,\\s*25\\s*\\))", flags: "m", linePattern: "\\b(?:const|let)\\s+points\\b", lineFlags: "", noInline: true },
        { type: "regex", id: "hasPush", label: "Add 10 with <code class=\"w3-codespan\">push()</code>", pattern: "^(?:(?!\\/\\/)[^\\n])*\\.push\\s*\\(\\s*10\\s*\\)", flags: "m", linePattern: "\\.push\\s*\\(", lineFlags: "", noInline: true },
        { type: "regex", id: "hasSort", label: "Sort with a compare function", pattern: "^(?:(?!\\/\\/)[^\\n])*\\.sort\\s*\\(\\s*(?:function\\s*\\w*\\s*)?\\s*\\(\\s*(\\w+)\\s*,\\s*(\\w+)\\s*\\)\\s*(?:=>\\s*)?(?:\\{\\s*return\\s+)?\\s*\\(?\\s*\\1\\s*-\\s*\\2\\b", flags: "m", linePattern: "\\.sort\\s*\\(", lineFlags: "", noInline: true },
        { type: "regex", id: "hasFilter", label: "Create <code class=\"w3-codespan\">over20</code> with <code class=\"w3-codespan\">filter()</code>", pattern: "^(?:(?!\\/\\/)[^\\n])*\\b(?:const|let)\\s+over20\\s*=\\s*points\\.filter\\s*\\((?:[\\s\\S]{0,80}?(?:>\\s*20\\b|\\b20\\s*<(?!=))|\\s*([A-Za-z_$][\\w$]*)\\s*\\)(?=[\\s\\S]*^(?:(?!\\/\\/)[^\\n])*\\bfunction\\s+\\1\\s*\\([^)]*\\)\\s*\\{[^;]{0,80}?(?:>\\s*20\\b|\\b20\\s*<(?!=))))|^(?:(?!\\/\\/)[^\\n])*\\b(?:function|const|let)\\s+([A-Za-z_$][\\w$]*)\\s*[=(][^;]{0,80}?(?:>\\s*20\\b|\\b20\\s*<(?!=))[\\s\\S]*^(?:(?!\\/\\/)[^\\n])*\\b(?:const|let)\\s+over20\\s*=\\s*points\\.filter\\s*\\(\\s*\\2\\s*\\)", flags: "m", linePattern: "\\.filter\\s*\\(", lineFlags: "", noInline: true }
      ],
      commonMistakes: [
        { pattern: "\\.sort\\s*\\(\\s*\\)", flags: "", msg: "Without a compare function, <code class='w3-codespan'>sort()</code> sorts numbers as strings, so 100 comes before 25. Give <code class='w3-codespan'>sort()</code> a function that returns <code class='w3-codespan'>a - b</code>." },
        { pattern: "\\bb\\s*-\\s*a\\b", flags: "", msg: "<code class='w3-codespan'>b - a</code> sorts the numbers in descending order. Use <code class='w3-codespan'>a - b</code> for ascending order." },
        { pattern: "\\bpoints\\[\\s*points\\.length\\s*\\]\\s*=", flags: "", msg: "This step is about the <code class='w3-codespan'>push()</code> method. Use it to add 10 to the end of the array." },
        { pattern: "^\\s*points\\s*=\\s*\\[", flags: "m", msg: "Do not assign a new array to <code class='w3-codespan'>points</code>. Use <code class='w3-codespan'>push()</code> to add an element." }
      ]
    }
  ]
};
