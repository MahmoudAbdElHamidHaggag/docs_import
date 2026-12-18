window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "math_round_dice",
      intro:
        "Inside the <code class='w3-codespan'>&lt;script&gt;</code> element, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Round <code class='w3-codespan'>x</code> to the nearest integer with <code class='w3-codespan'>Math.round()</code>. Store it in <code class='w3-codespan'>rounded</code></li>" +
        "<li style='margin-top:8px'>Round <code class='w3-codespan'>x</code> down with <code class='w3-codespan'>Math.floor()</code>. Store it in <code class='w3-codespan'>down</code></li>" +
        "<li style='margin-top:8px'>Use <code class='w3-codespan'>Math.random()</code> to store a random integer from <strong>1</strong> to <strong>6</strong> in <code class='w3-codespan'>dice</code></li>" +
        "<li style='margin-top:8px'>Display the result in the element with <code class='w3-codespan'>id=\"demo\"</code></li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The page should show something like: <strong>5, 4, 3</strong></p>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h2>Math</h2>\n" +
        "<p id=\"demo\"></p>\n" +
        "\n" +
        "<script>\n" +
        "let x = 4.7;\n" +
        "\n" +
        "// Step 1: round x to the nearest integer\n" +
        "\n" +
        "// Step 2: round x down\n" +
        "\n" +
        "// Step 3: roll a dice\n" +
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
        "<h2>Math</h2>\n" +
        "<p id=\"demo\"></p>\n" +
        "\n" +
        "<script>\n" +
        "let x = 4.7;\n" +
        "\n" +
        "// Step 1: round x to the nearest integer\n" +
        "let rounded = Math.round(x);\n" +
        "\n" +
        "// Step 2: round x down\n" +
        "let down = Math.floor(x);\n" +
        "\n" +
        "// Step 3: roll a dice\n" +
        "let dice = Math.floor(Math.random() * 6) + 1;\n" +
        "\n" +
        "// Step 4: show the result\n" +
        "document.getElementById(\"demo\").innerHTML = rounded + \", \" + down + \", \" + dice;\n" +
        "</script>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasRound", label: "<code class=\"w3-codespan\">rounded</code> with <code class=\"w3-codespan\">Math.round()</code>", pattern: "^(?:(?!\\/\\/)[^\\n])*\\brounded\\s*=\\s*Math\\.round\\s*\\(\\s*x\\s*\\)", flags: "m", linePattern: "\\brounded\\s*=", lineFlags: "", noInline: true },
        { type: "regex", id: "hasFloor", label: "<code class=\"w3-codespan\">down</code> with <code class=\"w3-codespan\">Math.floor()</code>", pattern: "^(?:(?!\\/\\/)[^\\n])*\\bdown\\s*=\\s*Math\\.(?:floor|trunc)\\s*\\(\\s*x\\s*\\)", flags: "m", linePattern: "\\bdown\\s*=", lineFlags: "", noInline: true },
        { type: "regex", id: "hasDice", label: "<code class=\"w3-codespan\">dice</code> is a random integer from 1 to 6", pattern: "^(?:(?!\\/\\/)[^\\n])*\\bdice\\s*=\\s*(?:Math\\.(?:floor|trunc)\\s*\\(\\s*(?:Math\\.random\\s*\\(\\s*\\)\\s*\\*\\s*6|6\\s*\\*\\s*Math\\.random\\s*\\(\\s*\\))\\s*(?:\\)\\s*\\+\\s*1\\b|\\+\\s*1\\s*\\))|1\\s*\\+\\s*Math\\.(?:floor|trunc)\\s*\\(\\s*(?:Math\\.random\\s*\\(\\s*\\)\\s*\\*\\s*6|6\\s*\\*\\s*Math\\.random\\s*\\(\\s*\\))\\s*\\))", flags: "m", linePattern: "\\bdice\\s*=", lineFlags: "", noInline: true },
        { type: "regex", id: "hasOutput", label: "Display the result in <code class=\"w3-codespan\">demo</code>", pattern: "^(?=[\\s\\S]*^(?:(?!\\/\\/)[^\\n])*(?:getElementById\\s*\\(\\s*[\"'`]demo[\"'`]\\s*\\)|querySelector\\s*\\(\\s*[\"'`]#demo[\"'`]\\s*\\)))(?=[\\s\\S]*^(?:(?!\\/\\/)[^\\n])*\\.(?:innerHTML|textContent|innerText)\\s*\\+?=)", flags: "m", linePattern: "\\.(?:innerHTML|textContent|innerText)\\s*\\+?=", lineFlags: "", noInline: true }
      ],
      commonMistakes: [
        { pattern: "\\bmath\\.(?:round|floor|random)\\b", flags: "", msg: "JavaScript is case-sensitive. <code class='w3-codespan'>Math</code> starts with a capital M." },
        { pattern: "\\bdice\\s*=\\s*Math\\.random\\s*\\(\\s*\\)\\s*\\*\\s*6", flags: "", msg: "<code class='w3-codespan'>Math.random() * 6</code> gives decimals, like 3.27. Put <code class='w3-codespan'>Math.floor()</code> around it." },
        { pattern: "\\bdice\\s*=\\s*Math\\.(?:floor|trunc)\\s*\\(\\s*(?:Math\\.random\\s*\\(\\s*\\)\\s*\\*\\s*6|6\\s*\\*\\s*Math\\.random\\s*\\(\\s*\\))\\s*\\)\\s*;?\\s*$", flags: "m", msg: "Without <code class='w3-codespan'>+ 1</code> you get a number from 0 to 5. Add 1 to get a number from 1 to 6." },
        { pattern: "\\bdice\\s*=\\s*Math\\.round\\s*\\(", flags: "", msg: "<code class='w3-codespan'>Math.round()</code> can give 0, and the numbers are not equally likely. Use <code class='w3-codespan'>Math.floor()</code> and add 1." },
        { pattern: "\\bdice\\s*=\\s*Math\\.floor\\s*\\(\\s*Math\\.random\\s*\\(\\s*\\)\\s*\\*\\s*7\\b", flags: "", msg: "<code class='w3-codespan'>Math.random() * 7</code> gives a number from 0 to 6. Multiply by 6 and add 1 to get 1 to 6." },
        { pattern: "\\bdown\\s*=\\s*Math\\.ceil\\s*\\(", flags: "", msg: "<code class='w3-codespan'>Math.ceil()</code> rounds up. Use <code class='w3-codespan'>Math.floor()</code> to round down." }
      ]
    }
  ]
};
