window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "functions_multiply_square",
      intro:
        "Inside the <code class='w3-codespan'>&lt;script&gt;</code> element, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Write a function <code class='w3-codespan'>multiply(a, b)</code> that returns <code class='w3-codespan'>a</code> times <code class='w3-codespan'>b</code></li>" +
        "<li style='margin-top:8px'>Call <code class='w3-codespan'>multiply</code> with <strong>4</strong> and <strong>5</strong>. Store the returned value in <code class='w3-codespan'>result</code></li>" +
        "<li style='margin-top:8px'>Write an arrow function named <code class='w3-codespan'>square</code> that returns <code class='w3-codespan'>x</code> times <code class='w3-codespan'>x</code></li>" +
        "<li style='margin-top:8px'>Display <code class='w3-codespan'>square(result)</code> in the element with <code class='w3-codespan'>id=\"demo\"</code></li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The page should show: <strong>Result: 400</strong></p>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h2>My Functions</h2>\n" +
        "<p id=\"demo\"></p>\n" +
        "\n" +
        "<script>\n" +
        "// Step 1: the multiply function\n" +
        "\n" +
        "// Step 2: call the function\n" +
        "\n" +
        "// Step 3: the square arrow function\n" +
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
        "<h2>My Functions</h2>\n" +
        "<p id=\"demo\"></p>\n" +
        "\n" +
        "<script>\n" +
        "// Step 1: the multiply function\n" +
        "function multiply(a, b) {\n" +
        "  return a * b;\n" +
        "}\n" +
        "\n" +
        "// Step 2: call the function\n" +
        "let result = multiply(4, 5);\n" +
        "\n" +
        "// Step 3: the square arrow function\n" +
        "const square = x => x * x;\n" +
        "\n" +
        "// Step 4: show the result\n" +
        "document.getElementById(\"demo\").innerHTML = \"Result: \" + square(result);\n" +
        "</script>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasMultiply", label: "Function <code class=\"w3-codespan\">multiply</code> returns <code class=\"w3-codespan\">a</code> times <code class=\"w3-codespan\">b</code>", pattern: "^(?:(?!\\/\\/)[^\\n])*(?:\\bfunction\\s+multiply\\s*|\\bmultiply\\s*=\\s*(?:function\\b\\s*)?)\\s*\\(\\s*([A-Za-z_$][\\w$]*)\\s*,\\s*([A-Za-z_$][\\w$]*)\\s*\\)\\s*(?:=>\\s*(?:\\{(?=[^}]*\\breturn\\b)[^}]*?)?|\\{(?=[^}]*\\breturn\\b)[^}]*?)\\s*\\(?\\s*(?:\\1\\s*\\*\\s*\\2|\\2\\s*\\*\\s*\\1)\\b", flags: "m", linePattern: "\\bfunction\\s+multiply\\b|\\bmultiply\\s*=|\\breturn\\s+\\(?\\s*[ab]\\s*\\*", lineFlags: "", noInline: true },
        { type: "regex", id: "hasCall", label: "<code class=\"w3-codespan\">result</code> is <code class=\"w3-codespan\">multiply(4, 5)</code>", pattern: "^(?:(?!\\/\\/)[^\\n])*\\bresult\\s*=\\s*multiply\\s*\\(\\s*(?:4\\s*,\\s*5|5\\s*,\\s*4)\\s*\\)", flags: "m", linePattern: "\\bresult\\s*=", lineFlags: "", noInline: true },
        { type: "regex", id: "hasArrow", label: "Arrow function <code class=\"w3-codespan\">square</code>", pattern: "^(?:(?!\\/\\/)[^\\n])*\\bsquare\\s*=\\s*\\(?\\s*([A-Za-z_$][\\w$]*)\\s*\\)?\\s*=>\\s*(?:\\{[^}]*?\\breturn\\s*)?\\s*\\(?\\s*(?:\\1\\s*\\*\\s*\\1\\b|\\1\\s*\\*\\*\\s*2\\b|Math\\.pow\\s*\\(\\s*\\1\\s*,\\s*2\\s*\\))", flags: "m", linePattern: "\\bsquare\\s*=", lineFlags: "", noInline: true },
        { type: "regex", id: "hasOutput", label: "Display <code class=\"w3-codespan\">square(result)</code> in <code class=\"w3-codespan\">demo</code>", pattern: "^(?=[\\s\\S]*^(?:(?!\\/\\/)[^\\n])*\\bsquare\\s*\\(\\s*result\\s*\\))(?=[\\s\\S]*^(?:(?!\\/\\/)[^\\n])*(?:getElementById\\s*\\(\\s*[\"'`]demo[\"'`]\\s*\\)|querySelector\\s*\\(\\s*[\"'`]#demo[\"'`]\\s*\\)))(?=[\\s\\S]*^(?:(?!\\/\\/)[^\\n])*\\.(?:innerHTML|textContent|innerText)\\s*\\+?=)", flags: "m", linePattern: "\\.(?:innerHTML|textContent|innerText)\\s*\\+?=", lineFlags: "", noInline: true }
      ],
      commonMistakes: [
        { pattern: "\\bfunction\\s+multiply\\s*\\([^)]*\\)\\s*\\{\\s*a\\s*\\*\\s*b", flags: "", msg: "Use <code class='w3-codespan'>return</code> to send the value back: <code class='w3-codespan'>return a * b;</code>" },
        { pattern: "\\bresult\\s*=\\s*multiply\\s*;?\\s*$", flags: "m", msg: "Add parentheses with the arguments to call the function: <code class='w3-codespan'>multiply(4, 5)</code>." },
        { pattern: "\\bfunction\\s+square\\b|\\bsquare\\s*=\\s*function\\b", flags: "", msg: "This step asks for an arrow function: <code class='w3-codespan'>const square = x =&gt; ...</code>" },
        { pattern: "\\bsquare\\s*=\\s*\\(?\\s*x\\s*\\)?\\s*->", flags: "", msg: "The arrow is written <code class='w3-codespan'>=&gt;</code> (an equals sign, then a greater-than sign)." },
        { pattern: "\\bFunction\\s+multiply\\b", flags: "", msg: "JavaScript is case-sensitive. Write <code class='w3-codespan'>function</code> in lowercase letters." }
      ]
    }
  ]
};
