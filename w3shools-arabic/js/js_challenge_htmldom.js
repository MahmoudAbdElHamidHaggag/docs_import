window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "htmldom_change_page",
      intro:
        "Inside the <code class='w3-codespan'>&lt;script&gt;</code> element, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Change the text of the heading to <strong>My DOM Page</strong></li>" +
        "<li style='margin-top:8px'>Make the heading <strong>blue</strong> with <code class='w3-codespan'>style.color</code></li>" +
        "<li style='margin-top:8px'>Change the text of the first <code class='w3-codespan'>.note</code> paragraph to <strong>Changed by JavaScript</strong></li>" +
        "<li style='margin-top:8px'>Add a new <code class='w3-codespan'>&lt;li&gt;</code> element with the text <strong>New item</strong> to the list</li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The page should show the heading <strong>My DOM Page</strong> in blue</p>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h2 id=\"title\">Old Title</h2>\n" +
        "<p class=\"note\">First note</p>\n" +
        "<p class=\"note\">Second note</p>\n" +
        "<ul id=\"list\"></ul>\n" +
        "\n" +
        "<script>\n" +
        "// Step 1: change the heading text\n" +
        "\n" +
        "// Step 2: change the heading color\n" +
        "\n" +
        "// Step 3: change the first note\n" +
        "\n" +
        "// Step 4: create a list item and add it to the list\n" +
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
        "<h2 id=\"title\">Old Title</h2>\n" +
        "<p class=\"note\">First note</p>\n" +
        "<p class=\"note\">Second note</p>\n" +
        "<ul id=\"list\"></ul>\n" +
        "\n" +
        "<script>\n" +
        "// Step 1: change the heading text\n" +
        "document.getElementById(\"title\").innerHTML = \"My DOM Page\";\n" +
        "\n" +
        "// Step 2: change the heading color\n" +
        "document.getElementById(\"title\").style.color = \"blue\";\n" +
        "\n" +
        "// Step 3: change the first note\n" +
        "document.querySelector(\".note\").innerHTML = \"Changed by JavaScript\";\n" +
        "\n" +
        "// Step 4: create a list item and add it to the list\n" +
        "const item = document.createElement(\"li\");\n" +
        "item.innerHTML = \"New item\";\n" +
        "document.getElementById(\"list\").appendChild(item);\n" +
        "</script>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "titleText", label: "Change the heading text to <strong>My DOM Page</strong>", pattern: "^(?![\\s\\S]*(?:querySelectorAll\\s*\\(\\s*[\"'`](?:#title|h2)[\"'`]\\s*\\)|getElementsByTagName\\s*\\(\\s*[\"'`]h2[\"'`]\\s*\\))\\s*\\.\\s*(?:innerHTML|textContent|innerText|style)\\b)(?=[\\s\\S]*(?:^|\\n)(?:(?!\\/\\/)[^\\n])*(?:getElementById\\s*\\(\\s*[\"'`]title[\"'`]\\s*\\)|querySelector\\s*\\(\\s*[\"'`](?:#title|h2)[\"'`]\\s*\\)|getElementsByTagName\\s*\\(\\s*[\"'`]h2[\"'`]\\s*\\)\\s*\\[\\s*0\\s*\\]))(?=[\\s\\S]*(?:^|\\n)(?:(?!\\/\\/)[^\\n])*\\.(?:innerHTML|textContent|innerText)\\s*=\\s*[\"'`]My DOM Page[\"'`])", flags: "", linePattern: "My DOM Page", lineFlags: "", noInline: true },
        { type: "regex", id: "titleColor", label: "Make the heading <strong>blue</strong>", pattern: "^(?![\\s\\S]*(?:querySelectorAll\\s*\\(\\s*[\"'`](?:#title|h2)[\"'`]\\s*\\)|getElementsByTagName\\s*\\(\\s*[\"'`]h2[\"'`]\\s*\\))\\s*\\.\\s*(?:innerHTML|textContent|innerText|style)\\b)(?=[\\s\\S]*(?:^|\\n)(?:(?!\\/\\/)[^\\n])*(?:getElementById\\s*\\(\\s*[\"'`]title[\"'`]\\s*\\)|querySelector\\s*\\(\\s*[\"'`](?:#title|h2)[\"'`]\\s*\\)|getElementsByTagName\\s*\\(\\s*[\"'`]h2[\"'`]\\s*\\)\\s*\\[\\s*0\\s*\\]))(?=[\\s\\S]*(?:^|\\n)(?:(?!\\/\\/)[^\\n])*\\.style\\s*\\.\\s*color\\s*=\\s*[\"'`]blue[\"'`])", flags: "", linePattern: "\\.style\\.color\\b|\\.color\\s*=", lineFlags: "", noInline: true },
        { type: "regex", id: "firstNote", label: "Change the first note to <strong>Changed by JavaScript</strong>", pattern: "^(?![\\s\\S]*(?:querySelectorAll\\s*\\(\\s*[\"'`](?:p\\.|\\.)note[\"'`]\\s*\\)|getElementsByClassName\\s*\\(\\s*[\"'`]note[\"'`]\\s*\\))\\s*\\.\\s*(?:innerHTML|textContent|innerText)\\b)(?=[\\s\\S]*(?:^|\\n)(?:(?!\\/\\/)[^\\n])*(?:querySelector(?:All)?\\s*\\(\\s*[\"'`](?:p\\.|\\.)note[\"'`]\\s*\\)|getElementsByClassName\\s*\\(\\s*[\"'`]note[\"'`]\\s*\\)))(?=[\\s\\S]*(?:^|\\n)(?:(?!\\/\\/)[^\\n])*\\.(?:innerHTML|textContent|innerText)\\s*=\\s*[\"'`]Changed by JavaScript[\"'`])", flags: "", linePattern: "Changed by JavaScript", lineFlags: "", noInline: true },
        { type: "regex", id: "addItem", label: "Add an <code class=\"w3-codespan\">&lt;li&gt;</code> with the text <strong>New item</strong> to the list", pattern: "^(?![\\s\\S]*(?:querySelectorAll\\s*\\(\\s*[\"'`](?:#list|ul)[\"'`]\\s*\\)|getElementsByTagName\\s*\\(\\s*[\"'`]ul[\"'`]\\s*\\))\\s*\\.\\s*(?:append|innerHTML))(?=[\\s\\S]*(?:^|\\n)(?:(?!\\/\\/)[^\\n])*(?:getElementById\\s*\\(\\s*[\"'`]list[\"'`]\\s*\\)|querySelector\\s*\\(\\s*[\"'`](?:#list|ul)[\"'`]\\s*\\)|getElementsByTagName\\s*\\(\\s*[\"'`]ul[\"'`]\\s*\\)\\s*\\[\\s*0\\s*\\]))(?:(?=[\\s\\S]*(?:^|\\n)(?:(?!\\/\\/)[^\\n])*\\.innerHTML\\s*\\+?=\\s*(?:[^;\\n]*\\+\\s*)?[\"'`]\\s*<li>\\s*New item\\s*</li>)|(?=[\\s\\S]*(?:^|\\n)(?:(?!\\/\\/)[^\\n])*\\bcreateElement\\s*\\(\\s*[\"'`]li[\"'`]\\s*\\))(?=[\\s\\S]*(?:^|\\n)(?:(?!\\/\\/)[^\\n])*(?:\\.(?:innerHTML|textContent|innerText)\\s*=\\s*|\\.append\\s*\\(\\s*|createTextNode\\s*\\(\\s*)[\"'`]New item[\"'`])(?=[\\s\\S]*(?:^|\\n)(?:(?!\\/\\/)[^\\n])*\\.(?:appendChild|append)\\s*\\(\\s*[A-Za-z_$][\\w$]*\\s*\\)))", flags: "", linePattern: "\\bcreateElement\\s*\\(|New item|\\.append(?:Child)?\\s*\\(", lineFlags: "", noInline: true }
      ],
      commonMistakes: [
        { pattern: "getElementById\\s*\\(\\s*[\"'`]#", flags: "", msg: "Do not use <code class='w3-codespan'>#</code> in <code class='w3-codespan'>getElementById()</code>. Write <code class='w3-codespan'>getElementById(\"title\")</code>." },
        { pattern: "querySelector(?:All)?\\s*\\(\\s*[\"'`]note[\"'`]", flags: "", msg: "A class selector starts with a dot: <code class='w3-codespan'>querySelector(\".note\")</code>." },
        { pattern: "(?:querySelectorAll|getElementsBy(?:ClassName|TagName))\\s*\\([^)]*\\)\\s*\\.\\s*(?:innerHTML|textContent|innerText|style|append)", flags: "", msg: "This method returns a list of elements. Add <code class='w3-codespan'>[0]</code> to get the first one, or use <code class='w3-codespan'>querySelector()</code>." },
        { pattern: "\\.style\\s*=\\s*[\"'`]blue|(?:\\)|\\b(?!style\\b)[A-Za-z_$][\\w$]*)\\s*\\.\\s*color\\s*=", flags: "", msg: "Set the color with <code class='w3-codespan'>.style.color = \"blue\"</code>." }
      ]
    }
  ]
};
