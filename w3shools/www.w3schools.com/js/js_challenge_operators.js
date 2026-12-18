window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "operators_cart",
      intro:
        "Inside the <code class='w3-codespan'>&lt;script&gt;</code> element, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Create a variable named <code class='w3-codespan'>total</code> with <code class='w3-codespan'>let</code>: <code class='w3-codespan'>price</code> times <code class='w3-codespan'>quantity</code></li>" +
        "<li style='margin-top:8px'>Add <strong>5</strong> to <code class='w3-codespan'>total</code> with the <code class='w3-codespan'>+=</code> operator</li>" +
        "<li style='margin-top:8px'>Store whether <code class='w3-codespan'>total</code> is greater than <strong>50</strong> in <code class='w3-codespan'>isBig</code></li>" +
        "<li style='margin-top:8px'>Display the result in the element with <code class='w3-codespan'>id=\"demo\"</code></li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The page should show: <strong>Total: 65, big order: true</strong></p>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h2>Shopping Cart</h2>\n" +
        "<p id=\"demo\"></p>\n" +
        "\n" +
        "<script>\n" +
        "let price = 20;\n" +
        "let quantity = 3;\n" +
        "\n" +
        "// Step 1: multiply the price by the quantity\n" +
        "\n" +
        "// Step 2: add 5 for shipping\n" +
        "\n" +
        "// Step 3: compare the total with 50\n" +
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
        "<h2>Shopping Cart</h2>\n" +
        "<p id=\"demo\"></p>\n" +
        "\n" +
        "<script>\n" +
        "let price = 20;\n" +
        "let quantity = 3;\n" +
        "\n" +
        "// Step 1: multiply the price by the quantity\n" +
        "let total = price * quantity;\n" +
        "\n" +
        "// Step 2: add 5 for shipping\n" +
        "total += 5;\n" +
        "\n" +
        "// Step 3: compare the total with 50\n" +
        "let isBig = total > 50;\n" +
        "\n" +
        "// Step 4: show the result\n" +
        "document.getElementById(\"demo\").innerHTML = \"Total: \" + total + \", big order: \" + isBig;\n" +
        "</script>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasTotal", label: "<code class=\"w3-codespan\">let total</code> is <code class=\"w3-codespan\">price</code> times <code class=\"w3-codespan\">quantity</code>", pattern: "^(?:(?!\\/\\/)[^\\n])*\\blet\\s+total\\s*=\\s*\\(?\\s*(?:price\\s*\\*\\s*quantity|quantity\\s*\\*\\s*price)\\b", flags: "m", linePattern: "\\blet\\s+total\\b", lineFlags: "", noInline: true },
        { type: "regex", id: "hasAddShipping", label: "Add 5 to <code class=\"w3-codespan\">total</code> with <code class=\"w3-codespan\">+=</code>", pattern: "^(?:(?!\\/\\/)[^\\n])*\\btotal\\s*\\+=\\s*5\\b", flags: "m", linePattern: "\\btotal\\s*\\+=", lineFlags: "", noInline: true },
        { type: "regex", id: "hasIsBig", label: "<code class=\"w3-codespan\">isBig</code> compares <code class=\"w3-codespan\">total</code> with 50", pattern: "^(?:(?!\\/\\/)[^\\n])*\\bisBig\\s*=\\s*\\(?\\s*(?:total\\s*>\\s*50\\b|50\\s*<\\s*total\\b)", flags: "m", linePattern: "\\bisBig\\s*=", lineFlags: "", noInline: true },
        { type: "regex", id: "hasOutput", label: "Display the result in <code class=\"w3-codespan\">demo</code>", pattern: "^(?=[\\s\\S]*^(?:(?!\\/\\/)[^\\n])*(?:getElementById\\s*\\(\\s*[\"'`]demo[\"'`]\\s*\\)|querySelector\\s*\\(\\s*[\"'`]#demo[\"'`]\\s*\\)))(?=[\\s\\S]*^(?:(?!\\/\\/)[^\\n])*\\.(?:innerHTML|textContent|innerText)\\s*\\+?=)", flags: "m", linePattern: "\\.(?:innerHTML|textContent|innerText)\\s*\\+?=", lineFlags: "", noInline: true }
      ],
      commonMistakes: [
        { pattern: "\\btotal\\s*=\\s*total\\s*\\+\\s*5\\b", flags: "", msg: "That works, but this step asks for the short form: <code class='w3-codespan'>total += 5</code>." },
        { pattern: "\\btotal\\s*=\\+", flags: "", msg: "The operator is <code class='w3-codespan'>+=</code> (plus first, then equals). <code class='w3-codespan'>total =+ 5</code> sets total to 5." },
        { pattern: "\\bconst\\s+total\\b", flags: "", msg: "<code class='w3-codespan'>total</code> changes in step 2, so declare it with <code class='w3-codespan'>let</code>, not <code class='w3-codespan'>const</code>." },
        { pattern: "\\btotal\\s*=>\\s*50", flags: "", msg: "Greater than is written <code class='w3-codespan'>&gt;</code>. The <code class='w3-codespan'>=&gt;</code> symbol is used for arrow functions." },
        { pattern: "\\.innerHtml\\b|\\.textcontent\\b", flags: "", msg: "JavaScript is case-sensitive. Write <code class='w3-codespan'>.innerHTML</code> or <code class='w3-codespan'>.textContent</code>." }
      ]
    }
  ]
};
