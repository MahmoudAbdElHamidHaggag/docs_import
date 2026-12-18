window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "htmlfirst_signup",
      intro:
        "Build this page HTML-first. In the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Use <code class='w3-codespan'>type=\"email\"</code> and the <code class='w3-codespan'>required</code> attribute on the <code class='w3-codespan'>&lt;input&gt;</code></li>" +
        "<li style='margin-top:8px'>Wrap the Step 2 paragraph in <code class='w3-codespan'>&lt;details&gt;</code> with the <code class='w3-codespan'>&lt;summary&gt;</code> <strong>More information</strong></li>" +
        "<li style='margin-top:8px'>Add a <code class='w3-codespan'>button:hover</code> rule that sets <code class='w3-codespan'>background-color</code> to <strong>#059862</strong></li>" +
        "<li style='margin-top:8px'>Use JavaScript to change the text of the element with <code class='w3-codespan'>id=\"demo\"</code></li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The page should show: <strong>Enhanced version: JavaScript is running.</strong></p>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        "button {\n" +
        "  background-color: #04AA6D;\n" +
        "  color: white;\n" +
        "  padding: 8px 16px;\n" +
        "  border: none;\n" +
        "}\n" +
        "\n" +
        "/* Step 3: hover effect */\n" +
        "\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<h2>Newsletter Signup</h2>\n" +
        "\n" +
        "<!-- Step 1: let the browser validate the email -->\n" +
        "<form action=\"/signup\" method=\"post\">\n" +
        "  <label for=\"email\">Email:</label>\n" +
        "  <input type=\"text\" id=\"email\" name=\"email\">\n" +
        "  <button type=\"submit\">Join</button>\n" +
        "</form>\n" +
        "\n" +
        "<!-- Step 2: let users open and close this text -->\n" +
        "<p>We send one email each week.</p>\n" +
        "\n" +
        "<p id=\"demo\">Basic version: this page works without JavaScript.</p>\n" +
        "\n" +
        "<script>\n" +
        "// Step 4: add JavaScript as an enhancement\n" +
        "\n" +
        "</script>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        "button {\n" +
        "  background-color: #04AA6D;\n" +
        "  color: white;\n" +
        "  padding: 8px 16px;\n" +
        "  border: none;\n" +
        "}\n" +
        "\n" +
        "/* Step 3: hover effect */\n" +
        "button:hover {\n" +
        "  background-color: #059862;\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<h2>Newsletter Signup</h2>\n" +
        "\n" +
        "<!-- Step 1: let the browser validate the email -->\n" +
        "<form action=\"/signup\" method=\"post\">\n" +
        "  <label for=\"email\">Email:</label>\n" +
        "  <input type=\"email\" id=\"email\" name=\"email\" required>\n" +
        "  <button type=\"submit\">Join</button>\n" +
        "</form>\n" +
        "\n" +
        "<!-- Step 2: let users open and close this text -->\n" +
        "<details>\n" +
        "  <summary>More information</summary>\n" +
        "  <p>We send one email each week.</p>\n" +
        "</details>\n" +
        "\n" +
        "<p id=\"demo\">Basic version: this page works without JavaScript.</p>\n" +
        "\n" +
        "<script>\n" +
        "// Step 4: add JavaScript as an enhancement\n" +
        "document.getElementById(\"demo\").innerHTML = \"Enhanced version: JavaScript is running.\";\n" +
        "</script>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "emailType", label: "Use <code class=\"w3-codespan\">type=\"email\"</code> on the <code class=\"w3-codespan\">&lt;input&gt;</code>", pattern: "<input\\b[^>]*\\btype\\s*=\\s*[\"']?email\\b", flags: "i", linePattern: "<input\\b", lineFlags: "i", noInline: true },
        { type: "regex", id: "requiredAttr", label: "Add <code class=\"w3-codespan\">required</code> to the <code class=\"w3-codespan\">&lt;input&gt;</code>", pattern: "<input\\b[^>]*\\srequired\\b", flags: "i", linePattern: "\\srequired\\b", lineFlags: "i", noInline: true },
        { type: "regex", id: "detailsSummary", label: "Use <code class=\"w3-codespan\">&lt;details&gt;</code> and <code class=\"w3-codespan\">&lt;summary&gt;</code>", pattern: "<details\\b[^>]*>\\s*<summary\\b[^>]*>\\s*More information\\s*</summary>[\\s\\S]*?We send one email each week\\.[\\s\\S]*?</details>", flags: "i", linePattern: "</?details\\b|<summary\\b", lineFlags: "i", noInline: true },
        { type: "regex", id: "hoverRule", label: "Add a <code class=\"w3-codespan\">button:hover</code> rule", pattern: "button:hover\\s*\\{[^}]*\\bbackground(?:-color)?\\s*:\\s*(?:#059862|rgb\\(\\s*5\\s*,\\s*152\\s*,\\s*98\\s*\\))", flags: "i", linePattern: "button:hover|#059862|rgb\\(\\s*5\\b", lineFlags: "i", noInline: true },
        { type: "regex", id: "enhanceText", label: "Change the text of <code class=\"w3-codespan\">demo</code> with JavaScript", pattern: "^(?=[\\s\\S]*^(?:(?!\\/\\/)[^\\n])*(?:getElementById\\s*\\(\\s*[\"'`]demo[\"'`]\\s*\\)|querySelector\\s*\\(\\s*[\"'`]#demo[\"'`]\\s*\\)))(?=[\\s\\S]*^(?:(?!\\/\\/)[^\\n])*\\.(?:innerHTML|textContent|innerText)\\s*\\+?=)", flags: "m", linePattern: "\\.(?:innerHTML|textContent|innerText)\\s*=", lineFlags: "", noInline: true }
      ],
      commonMistakes: [
        { pattern: "button\\s+:hover|button\\.hover|button:\\s+hover", flags: "i", msg: "Write the selector as <code class='w3-codespan'>button:hover</code>, with a colon and no spaces." },
        { pattern: "<summary\\b[^>]*>[^<]*</summary>\\s*<details\\b", flags: "i", msg: "Put the <code class='w3-codespan'>&lt;summary&gt;</code> element inside <code class='w3-codespan'>&lt;details&gt;</code>, as its first child." },
        { pattern: "mouseover", flags: "i", msg: "You do not need JavaScript for the hover effect. Use the CSS <code class='w3-codespan'>:hover</code> selector." },
        { pattern: "\\balert\\s*\\(", flags: "", msg: "Do not use <code class='w3-codespan'>alert()</code>. Change the text of the element with <code class='w3-codespan'>id=\"demo\"</code>." }
      ]
    }
  ]
};
