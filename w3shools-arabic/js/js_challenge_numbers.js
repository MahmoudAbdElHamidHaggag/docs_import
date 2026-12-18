window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "numbers_convert",
      intro:
        "Inside the <code class='w3-codespan'>&lt;script&gt;</code> element, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Convert <code class='w3-codespan'>a</code> to a number with <code class='w3-codespan'>Number()</code> and add <code class='w3-codespan'>b</code>. Store the result in <code class='w3-codespan'>sum</code></li>" +
        "<li style='margin-top:8px'>Store <code class='w3-codespan'>sum</code> divided by <strong>2</strong> in <code class='w3-codespan'>half</code></li>" +
        "<li style='margin-top:8px'>Use <code class='w3-codespan'>toFixed()</code> to write <code class='w3-codespan'>half</code> with <strong>2</strong> decimals. Store it in <code class='w3-codespan'>text</code></li>" +
        "<li style='margin-top:8px'>Display the result in the element with <code class='w3-codespan'>id=\"demo\"</code></li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The page should show: <strong>Sum: 15, half: 7.50</strong></p>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h2>Numbers</h2>\n" +
        "<p id=\"demo\"></p>\n" +
        "\n" +
        "<script>\n" +
        "let a = \"10\";\n" +
        "let b = 5;\n" +
        "\n" +
        "// Step 1: add a and b as numbers\n" +
        "\n" +
        "// Step 2: divide the sum by 2\n" +
        "\n" +
        "// Step 3: write the result with two decimals\n" +
        "\n" +
        "// Step 4: show the result\n" +
        "\n" +
        "</script>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h2>Numbers</h2>\n" +
        "<p id=\"demo\"></p>\n" +
        "\n" +
        "<script>\n" +
        "let a = \"10\";\n" +
        "let b = 5;\n" +
        "\n" +
        "// Step 1: add a and b as numbers\n" +
        "let sum = Number(a) + b;\n" +
        "\n" +
        "// Step 2: divide the sum by 2\n" +
        "let half = sum / 2;\n" +
        "\n" +
        "// Step 3: write the result with two decimals\n" +
        "let text = half.toFixed(2);\n" +
        "\n" +
        "// Step 4: show the result\n" +
        "document.getElementById(\"demo\").innerHTML = \"Sum: \" + sum + \", half: \" + text;\n" +
        "</script>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasSum", label: "<code class=\"w3-codespan\">sum</code> adds <code class=\"w3-codespan\">a</code> as a number and <code class=\"w3-codespan\">b</code>", pattern: "^(?:(?!\\/\\/)[^\\n])*\\bsum\\s*=\\s*(?:(?:(?:Number|parseInt|parseFloat)\\s*\\(\\s*a\\s*(?:,\\s*10\\s*)?\\)|\\+\\s*a\\b|\\(\\s*\\+\\s*a\\s*\\))\\s*\\+\\s*(?:b\\b|Number\\s*\\(\\s*b\\s*\\))|(?:b|Number\\s*\\(\\s*b\\s*\\))\\s*\\+\\s*(?:(?:Number|parseInt|parseFloat)\\s*\\(\\s*a\\s*(?:,\\s*10\\s*)?\\)|\\+\\s*a\\b|\\(\\s*\\+\\s*a\\s*\\)))", flags: "m", linePattern: "\\bsum\\s*=", lineFlags: "", noInline: true },
        { type: "regex", id: "hasHalf", label: "<code class=\"w3-codespan\">half</code> is <code class=\"w3-codespan\">sum</code> divided by 2", pattern: "^(?:(?!\\/\\/)[^\\n])*\\bhalf\\s*=\\s*(?:sum\\s*(?:\\/\\s*2|\\*\\s*0?\\.5)\\b|0?\\.5\\s*\\*\\s*sum\\b)", flags: "m", linePattern: "\\bhalf\\s*=", lineFlags: "", noInline: true },
        { type: "regex", id: "hasToFixed", label: "<code class=\"w3-codespan\">text</code> with <code class=\"w3-codespan\">toFixed(2)</code>", pattern: "^(?:(?!\\/\\/)[^\\n])*\\btext\\s*=\\s*half\\s*\\.\\s*toFixed\\s*\\(\\s*2\\s*\\)", flags: "m", linePattern: "\\btext\\s*=", lineFlags: "", noInline: true },
        { type: "regex", id: "hasOutput", label: "Display the result in <code class=\"w3-codespan\">demo</code>", pattern: "^(?=[\\s\\S]*^(?:(?!\\/\\/)[^\\n])*(?:getElementById\\s*\\(\\s*[\"'`]demo[\"'`]\\s*\\)|querySelector\\s*\\(\\s*[\"'`]#demo[\"'`]\\s*\\)))(?=[\\s\\S]*^(?:(?!\\/\\/)[^\\n])*\\.(?:innerHTML|textContent|innerText)\\s*\\+?=)", flags: "m", linePattern: "\\.(?:innerHTML|textContent|innerText)\\s*\\+?=", lineFlags: "", noInline: true }
      ],
      commonMistakes: [
        { pattern: "\\bsum\\s*=\\s*(?:a\\s*\\+\\s*b|b\\s*\\+\\s*a)\\b", flags: "", msg: "<code class='w3-codespan'>a</code> is a string, so <code class='w3-codespan'>a + b</code> joins the text and gives \"105\". Convert it first: <code class='w3-codespan'>Number(a) + b</code>." },
        { pattern: "\\bNumber\\s*\\(\\s*a\\s*\\+\\s*b\\s*\\)", flags: "", msg: "<code class='w3-codespan'>a + b</code> inside <code class='w3-codespan'>Number()</code> joins the text first and gives 105. Convert only <code class='w3-codespan'>a</code>: <code class='w3-codespan'>Number(a) + b</code>." },
        { pattern: "\\bnumber\\s*\\(\\s*a\\s*\\)", flags: "", msg: "JavaScript is case-sensitive. Write <code class='w3-codespan'>Number()</code> with a capital N." },
        { pattern: "\\.tofixed\\b|\\.toFixed\\s*\\(\\s*\\)", flags: "", msg: "Write <code class='w3-codespan'>toFixed(2)</code>: a capital F, and the number of decimals inside the parentheses." }
      ]
    }
  ]
};
