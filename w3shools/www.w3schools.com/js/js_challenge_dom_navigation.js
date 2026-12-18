window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "dom_navigation_list",
      intro:
        "Inside the <code class='w3-codespan'>&lt;script&gt;</code> element, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Create an <code class='w3-codespan'>&lt;li&gt;</code> element named <code class='w3-codespan'>item</code>. Add the text <strong>\"Butter\"</strong> to it with <code class='w3-codespan'>createTextNode()</code></li>" +
        "<li style='margin-top:8px'>Append <code class='w3-codespan'>item</code> to the list with <code class='w3-codespan'>id=\"list\"</code></li>" +
        "<li style='margin-top:8px'>Store all <code class='w3-codespan'>&lt;li&gt;</code> elements in <code class='w3-codespan'>items</code>, with <code class='w3-codespan'>getElementsByTagName()</code></li>" +
        "<li style='margin-top:8px'>Display the number of items and the last item's text in the element with <code class='w3-codespan'>id=\"demo\"</code></li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The page should show: <strong>4 items. Last: Butter</strong></p>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h2>My Shopping List</h2>\n" +
        "<ul id=\"list\">\n" +
        "  <li>Milk</li>\n" +
        "  <li>Bread</li>\n" +
        "  <li>Eggs</li>\n" +
        "</ul>\n" +
        "<p id=\"demo\"></p>\n" +
        "\n" +
        "<script>\n" +
        "// Step 1: create a new li element with a text node\n" +
        "\n" +
        "// Step 2: append it to the list\n" +
        "\n" +
        "// Step 3: get all li elements\n" +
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
        "<h2>My Shopping List</h2>\n" +
        "<ul id=\"list\">\n" +
        "  <li>Milk</li>\n" +
        "  <li>Bread</li>\n" +
        "  <li>Eggs</li>\n" +
        "</ul>\n" +
        "<p id=\"demo\"></p>\n" +
        "\n" +
        "<script>\n" +
        "// Step 1: create a new li element with a text node\n" +
        "const item = document.createElement(\"li\");\n" +
        "item.appendChild(document.createTextNode(\"Butter\"));\n" +
        "\n" +
        "// Step 2: append it to the list\n" +
        "document.getElementById(\"list\").appendChild(item);\n" +
        "\n" +
        "// Step 3: get all li elements\n" +
        "const items = document.getElementsByTagName(\"li\");\n" +
        "\n" +
        "// Step 4: show the result\n" +
        "document.getElementById(\"demo\").innerHTML = items.length + \" items. Last: \" + items[items.length - 1].firstChild.nodeValue;\n" +
        "</script>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasCreateElement", label: "Create the <code class=\"w3-codespan\">&lt;li&gt;</code> element <code class=\"w3-codespan\">item</code>", pattern: "^(?:(?!\\/\\/)[^\\n])*\\bitem\\s*=\\s*document\\.createElement\\s*\\(\\s*[\"'`]li[\"'`]\\s*\\)", flags: "m", linePattern: "\\.createElement\\s*\\(", lineFlags: "", noInline: true },
        { type: "regex", id: "hasTextNode", label: "Add the text node <strong>\"Butter\"</strong> to <code class=\"w3-codespan\">item</code>", pattern: "^(?:(?!\\/\\/)[^\\n])*(?:\\bcreateTextNode\\s*\\(\\s*[\"'`]Butter[\"'`]\\s*\\)(?:(?:(?!\\/\\/)[^\\n])*?|[\\s\\S]*?^(?:(?!\\/\\/)[^\\n])*?)\\bitem\\.append(?:Child)?\\s*\\(|\\bitem\\.append(?:Child)?\\s*\\(\\s*document\\.createTextNode\\s*\\(\\s*[\"'`]Butter[\"'`]\\s*\\))", flags: "m", linePattern: "\\.createTextNode\\s*\\(|\\bitem\\.append(?:Child)?\\s*\\(", lineFlags: "", noInline: true },
        { type: "regex", id: "hasAppendItem", label: "Append <code class=\"w3-codespan\">item</code> to the list", pattern: "^(?:(?!\\/\\/)[^\\n])*\\.append(?:Child)?\\s*\\(\\s*item\\s*\\)", flags: "m", linePattern: "\\.append(?:Child)?\\s*\\(\\s*item\\s*\\)", lineFlags: "", noInline: true },
        { type: "regex", id: "hasCollection", label: "Store all <code class=\"w3-codespan\">&lt;li&gt;</code> elements in <code class=\"w3-codespan\">items</code>", pattern: "^(?:(?!\\/\\/)[^\\n])*\\bitems\\s*=\\s*(?:[^;\\n]*?\\.)?(?:getElementsByTagName|querySelectorAll)\\s*\\(\\s*[\"'`]li[\"'`]\\s*\\)", flags: "m", linePattern: "\\.(?:getElementsByTagName|querySelectorAll)\\s*\\(", lineFlags: "", noInline: true },
        { type: "regex", id: "hasOutput", label: "Display the result in <code class=\"w3-codespan\">demo</code>", pattern: "^(?=[\\s\\S]*^(?:(?!\\/\\/)[^\\n])*(?:getElementById\\s*\\(\\s*[\"'`]demo[\"'`]\\s*\\)|querySelector\\s*\\(\\s*[\"'`]#demo[\"'`]\\s*\\)))(?=[\\s\\S]*^(?:(?!\\/\\/)[^\\n])*\\.(?:innerHTML|textContent|innerText)\\s*\\+?=)", flags: "m", linePattern: "\\.(?:innerHTML|textContent|innerText)\\s*\\+?=", lineFlags: "", noInline: true }
      ],
      commonMistakes: [
        { pattern: "\\bgetElementByTagName\\s*\\(", flags: "", msg: "The method name is <code class='w3-codespan'>getElementsByTagName()</code>, with <strong>Elements</strong> (plural)." },
        { pattern: "^(?:(?!\\/\\/)[^\\n])*\\bitem\\.(?:textContent|innerHTML|innerText)\\s*=", flags: "m", msg: "This step practices text nodes. Create one with <code class='w3-codespan'>document.createTextNode(\"Butter\")</code> and append it to <code class='w3-codespan'>item</code>." },
        { pattern: "\\.appendChild\\s*\\(\\s*[\"'`]", flags: "", msg: "<code class='w3-codespan'>appendChild()</code> needs a node, not a string. Create it first with <code class='w3-codespan'>document.createTextNode(\"Butter\")</code>." },
        { pattern: "\\bitems\\[\\s*items\\.length\\s*\\]", flags: "", msg: "Indexes start at 0, so the last index is <code class='w3-codespan'>items.length - 1</code>." }
      ]
    }
  ]
};
