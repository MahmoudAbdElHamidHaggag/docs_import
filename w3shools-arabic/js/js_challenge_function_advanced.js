window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "function_advanced_call_bind_closure",
      intro:
        "Inside the <code class='w3-codespan'>&lt;script&gt;</code> element, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Run <code class='w3-codespan'>greet</code> with <code class='w3-codespan'>call()</code>, using <code class='w3-codespan'>person</code> as <strong>this</strong> and <strong>\"Hello\"</strong> as the argument</li>" +
        "<li style='margin-top:8px'>Use <code class='w3-codespan'>bind()</code> to create <code class='w3-codespan'>greetJohn</code>, which always uses <code class='w3-codespan'>person</code> as <strong>this</strong>. Call it with <strong>\"Hi\"</strong></li>" +
        "<li style='margin-top:8px'>Call <code class='w3-codespan'>makeCounter()</code> and store the returned function in <code class='w3-codespan'>add</code>. Then call <code class='w3-codespan'>add()</code> two times</li>" +
        "<li style='margin-top:8px'>Display the results in the element with <code class='w3-codespan'>id=\"demo\"</code></li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The page should show: <strong>Hello John, Hi John, 2</strong></p>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h2>Advanced Functions</h2>\n" +
        "<p id=\"demo\"></p>\n" +
        "\n" +
        "<script>\n" +
        "const person = { name: \"John\" };\n" +
        "\n" +
        "function greet(greeting) {\n" +
        "  return greeting + \" \" + this.name;\n" +
        "}\n" +
        "\n" +
        "function makeCounter() {\n" +
        "  let count = 0;\n" +
        "  return function () {\n" +
        "    count++;\n" +
        "    return count;\n" +
        "  };\n" +
        "}\n" +
        "\n" +
        "// Step 1: use call()\n" +
        "\n" +
        "// Step 2: use bind()\n" +
        "\n" +
        "// Step 3: use the closure\n" +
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
        "<h2>Advanced Functions</h2>\n" +
        "<p id=\"demo\"></p>\n" +
        "\n" +
        "<script>\n" +
        "const person = { name: \"John\" };\n" +
        "\n" +
        "function greet(greeting) {\n" +
        "  return greeting + \" \" + this.name;\n" +
        "}\n" +
        "\n" +
        "function makeCounter() {\n" +
        "  let count = 0;\n" +
        "  return function () {\n" +
        "    count++;\n" +
        "    return count;\n" +
        "  };\n" +
        "}\n" +
        "\n" +
        "// Step 1: use call()\n" +
        "let text1 = greet.call(person, \"Hello\");\n" +
        "\n" +
        "// Step 2: use bind()\n" +
        "const greetJohn = greet.bind(person);\n" +
        "let text2 = greetJohn(\"Hi\");\n" +
        "\n" +
        "// Step 3: use the closure\n" +
        "const add = makeCounter();\n" +
        "add();\n" +
        "let count = add();\n" +
        "\n" +
        "// Step 4: show the result\n" +
        "document.getElementById(\"demo\").innerHTML = text1 + \", \" + text2 + \", \" + count;\n" +
        "</script>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasCall", label: "Use <code class=\"w3-codespan\">call()</code> with <code class=\"w3-codespan\">person</code> and <strong>\"Hello\"</strong>", pattern: "^(?:(?!\\/\\/)[^\\n])*\\bgreet\\.call\\s*\\(\\s*person\\s*,\\s*[\"'`]Hello[\"'`]\\s*\\)", flags: "m", linePattern: "\\.call\\s*\\(", lineFlags: "", noInline: true },
        { type: "regex", id: "hasBind", label: "Create <code class=\"w3-codespan\">greetJohn</code> with <code class=\"w3-codespan\">bind()</code>", pattern: "^(?:(?!\\/\\/)[^\\n])*\\bgreetJohn\\s*=\\s*greet\\.bind\\s*\\(\\s*person\\s*\\)", flags: "m", linePattern: "\\.bind\\s*\\(", lineFlags: "", noInline: true },
        { type: "regex", id: "hasCallBound", label: "Call <code class=\"w3-codespan\">greetJohn</code> with <strong>\"Hi\"</strong>", pattern: "^(?:(?!\\/\\/)[^\\n])*\\bgreetJohn\\s*\\(\\s*[\"'`]Hi[\"'`]\\s*\\)", flags: "m", linePattern: "\\bgreetJohn\\s*\\(", lineFlags: "", noInline: true },
        { type: "regex", id: "hasCounter", label: "Store the function from <code class=\"w3-codespan\">makeCounter()</code> in <code class=\"w3-codespan\">add</code>", pattern: "^(?:(?!\\/\\/)[^\\n])*\\badd\\s*=\\s*makeCounter\\s*\\(\\s*\\)", flags: "m", linePattern: "\\badd\\s*=\\s*makeCounter\\b", lineFlags: "", noInline: true },
        { type: "regex", id: "hasCount", label: "Call <code class=\"w3-codespan\">add()</code> two times", pattern: "^(?:(?!\\/\\/)[^\\n])*\\badd\\s*=\\s*makeCounter\\s*\\(\\s*\\)(?:(?:(?!\\/\\/)[^\\n])*?|[\\s\\S]*?^(?:(?!\\/\\/)[^\\n])*?)\\badd\\s*\\(\\s*\\)(?:(?:(?!\\/\\/)[^\\n])*?|[\\s\\S]*?^(?:(?!\\/\\/)[^\\n])*?)\\badd\\s*\\(\\s*\\)", flags: "m", linePattern: "\\badd\\s*\\(\\s*\\)", lineFlags: "", noInline: true },
        { type: "regex", id: "hasOutput", label: "Display the results in <code class=\"w3-codespan\">demo</code>", pattern: "^(?=[\\s\\S]*^(?:(?!\\/\\/)[^\\n])*(?:getElementById\\s*\\(\\s*[\"'`]demo[\"'`]\\s*\\)|querySelector\\s*\\(\\s*[\"'`]#demo[\"'`]\\s*\\)))(?=[\\s\\S]*^(?:(?!\\/\\/)[^\\n])*\\.(?:innerHTML|textContent|innerText)\\s*\\+?=)", flags: "m", linePattern: "\\.(?:innerHTML|textContent|innerText)\\s*\\+?=", lineFlags: "", noInline: true }
      ],
      commonMistakes: [
        { pattern: "greet\\.call\\s*\\(\\s*[\"'`]Hello", flags: "", msg: "<code class='w3-codespan'>call()</code> takes the <strong>this</strong> object first: <code class='w3-codespan'>greet.call(person, \"Hello\")</code>." },
        { pattern: "\\bgreetJohn\\s*=\\s*greet\\.call\\s*\\(", flags: "", msg: "<code class='w3-codespan'>call()</code> runs the function at once. Use <code class='w3-codespan'>bind()</code> to get a new function that you can call later." },
        { pattern: "\\badd\\s*=\\s*makeCounter\\s*(?:;|$)", flags: "m", msg: "Call <code class='w3-codespan'>makeCounter()</code> with parentheses, so that <code class='w3-codespan'>add</code> gets the inner function." },
        { pattern: "=\\s*add\\s*(?:;|$)", flags: "m", msg: "<code class='w3-codespan'>add</code> is a function. Call it with <code class='w3-codespan'>add()</code> to get the next number." }
      ]
    }
  ]
};
