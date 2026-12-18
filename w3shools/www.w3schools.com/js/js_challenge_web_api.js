window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "web_api_storage_validation",
      intro:
        "Inside the <code class='w3-codespan'>&lt;script&gt;</code> element, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Use <code class='w3-codespan'>localStorage.setItem()</code> to store <strong>\"John\"</strong> with the name <strong>\"username\"</strong></li>" +
        "<li style='margin-top:8px'>Read it back with <code class='w3-codespan'>getItem()</code> into a variable named <code class='w3-codespan'>username</code></li>" +
        "<li style='margin-top:8px'>If <code class='w3-codespan'>checkValidity()</code> is false for the input with <code class='w3-codespan'>id=\"age\"</code>, change <code class='w3-codespan'>text</code> to <strong>\"Age not valid\"</strong></li>" +
        "<li style='margin-top:8px'>Display <code class='w3-codespan'>username</code> and <code class='w3-codespan'>text</code> in the element with <code class='w3-codespan'>id=\"demo\"</code></li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The page should show: <strong>John: Age not valid</strong></p>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h2>Web Storage and Validation</h2>\n" +
        "<p>Age: <input id=\"age\" type=\"number\" max=\"100\" value=\"150\"></p>\n" +
        "<p id=\"demo\"></p>\n" +
        "\n" +
        "<script>\n" +
        "// Step 1: store the name in localStorage\n" +
        "\n" +
        "// Step 2: read the name back\n" +
        "\n" +
        "// Step 3: check the age input\n" +
        "let text = \"Age OK\";\n" +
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
        "<h2>Web Storage and Validation</h2>\n" +
        "<p>Age: <input id=\"age\" type=\"number\" max=\"100\" value=\"150\"></p>\n" +
        "<p id=\"demo\"></p>\n" +
        "\n" +
        "<script>\n" +
        "// Step 1: store the name in localStorage\n" +
        "localStorage.setItem(\"username\", \"John\");\n" +
        "\n" +
        "// Step 2: read the name back\n" +
        "let username = localStorage.getItem(\"username\");\n" +
        "\n" +
        "// Step 3: check the age input\n" +
        "let text = \"Age OK\";\n" +
        "const ageInput = document.getElementById(\"age\");\n" +
        "if (!ageInput.checkValidity()) {\n" +
        "  text = \"Age not valid\";\n" +
        "}\n" +
        "\n" +
        "// Step 4: show the result\n" +
        "document.getElementById(\"demo\").innerHTML = username + \": \" + text;\n" +
        "</script>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasSetItem", label: "Store <strong>\"John\"</strong> as <strong>\"username\"</strong> with <code class=\"w3-codespan\">setItem()</code>", pattern: "^(?:(?!\\/\\/)[^\\n])*\\blocalStorage\\s*\\.\\s*setItem\\s*\\(\\s*[\"'`]username[\"'`]\\s*,\\s*[\"'`]John[\"'`]\\s*\\)", flags: "m", linePattern: "\\.setItem\\s*\\(", lineFlags: "", noInline: true },
        { type: "regex", id: "hasGetItem", label: "Read it into <code class=\"w3-codespan\">username</code> with <code class=\"w3-codespan\">getItem()</code>", pattern: "^(?:(?!\\/\\/)[^\\n])*\\b(?:let|const)\\s+username\\s*=\\s*(?:window\\s*\\.\\s*)?localStorage\\s*\\.\\s*getItem\\s*\\(\\s*[\"'`]username[\"'`]\\s*\\)", flags: "m", linePattern: "\\.getItem\\s*\\(", lineFlags: "", noInline: true },
        { type: "regex", id: "hasAgeInput", label: "Get the input with <code class=\"w3-codespan\">id=\"age\"</code>", pattern: "^(?:(?!\\/\\/)[^\\n])*(?:getElementById\\s*\\(\\s*[\"'`]age[\"'`]\\s*\\)|querySelector\\s*\\(\\s*[\"'`](?:#age|input)[\"'`]\\s*\\))", flags: "m", linePattern: "[\"'`]#?age[\"'`]", lineFlags: "", noInline: true },
        { type: "regex", id: "hasCheckValidity", label: "Show <strong>\"Age not valid\"</strong> when <code class=\"w3-codespan\">checkValidity()</code> is false", pattern: "^(?=[\\s\\S]*^(?:(?!\\/\\/)[^\\n])*(?:!\\s*\\(?\\s*[A-Za-z_$][\\w$]*(?:\\s*\\.\\s*[A-Za-z_$][\\w$]*|\\s*\\([^()\\n]*\\))*?\\s*\\.\\s*(?:checkValidity\\s*\\(\\s*\\)|validity\\s*\\.\\s*valid\\b)|\\.\\s*(?:checkValidity\\s*\\(\\s*\\)|validity\\s*\\.\\s*valid\\b)\\s*(?:===?\\s*false\\b|!==?\\s*true\\b|\\?[^:\\n]*:\\s*[\"'`]Age not valid[\"'`]|\\)[\\s\\S]*?\\belse\\b\\s*\\{?\\s*text\\s*=\\s*[\"'`]Age not valid[\"'`])|\\b(?:const|let|var)\\s+([A-Za-z_$][\\w$]*)\\s*=[^;\\n]*\\.\\s*(?:checkValidity\\s*\\(\\s*\\)|validity\\s*\\.\\s*valid\\b)[\\s\\S]*?(?:!\\s*\\1\\b|\\b\\1\\s*(?:===?\\s*false\\b|!==?\\s*true\\b|\\?[^:\\n]*:\\s*[\"'`]Age not valid[\"'`]))))(?=[\\s\\S]*^(?:(?!\\/\\/)[^\\n])*[\"'`]Age not valid[\"'`])", flags: "m", linePattern: "\\.checkValidity\\s*\\(|\\.validity\\.valid\\b|Age not valid", lineFlags: "", noInline: true },
        { type: "regex", id: "hasOutput", label: "Display the result in <code class=\"w3-codespan\">demo</code>", pattern: "^(?=[\\s\\S]*^(?:(?!\\/\\/)[^\\n])*(?:getElementById\\s*\\(\\s*[\"'`]demo[\"'`]\\s*\\)|querySelector\\s*\\(\\s*[\"'`]#demo[\"'`]\\s*\\)))(?=[\\s\\S]*^(?:(?!\\/\\/)[^\\n])*\\.(?:innerHTML|textContent|innerText)\\s*\\+?=)", flags: "m", linePattern: "\\.(?:innerHTML|textContent|innerText)\\s*=", lineFlags: "", noInline: true }
      ],
      commonMistakes: [
        { pattern: "localStorage\\.setItem\\s*\\(\\s*[\"'`]John[\"'`]", flags: "", msg: "<code class='w3-codespan'>setItem()</code> takes the name first, then the value: <code class='w3-codespan'>setItem(\"username\", \"John\")</code>." },
        { pattern: "localStorage\\.getItem\\s*\\(\\s*username\\s*\\)", flags: "", msg: "The name must be in quotes: <code class='w3-codespan'>getItem(\"username\")</code>." },
        { pattern: "\\blocalstorage\\b|\\bLocalStorage\\b", flags: "", msg: "JavaScript is case-sensitive. Write <code class='w3-codespan'>localStorage</code> (small l, capital S)." },
        { pattern: "\\.checkValidity(?!\\s*\\()", flags: "", msg: "<code class='w3-codespan'>checkValidity</code> is a method. Call it with parentheses: <code class='w3-codespan'>checkValidity()</code>." }
      ]
    }
  ]
};
