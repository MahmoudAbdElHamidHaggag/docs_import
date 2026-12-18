window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "json_parse_stringify",
      intro:
        "Inside the <code class='w3-codespan'>&lt;script&gt;</code> element, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Parse <code class='w3-codespan'>text</code> with <code class='w3-codespan'>JSON.parse()</code> into a constant named <code class='w3-codespan'>person</code></li>" +
        "<li style='margin-top:8px'>Change <code class='w3-codespan'>person.age</code> to <strong>31</strong></li>" +
        "<li style='margin-top:8px'>Display the name and the first car in the element with <code class='w3-codespan'>id=\"demo\"</code></li>" +
        "<li style='margin-top:8px'>Display <code class='w3-codespan'>person</code> with <code class='w3-codespan'>JSON.stringify()</code> in the element with <code class='w3-codespan'>id=\"json\"</code></li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The page should show: <strong>John drives a Ford</strong>, and the JSON text with the age <strong>31</strong></p>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h2>JSON Practice</h2>\n" +
        "<p id=\"demo\"></p>\n" +
        "<pre id=\"json\"></pre>\n" +
        "\n" +
        "<script>\n" +
        "const text = '{\"name\":\"John\",\"age\":30,\"cars\":[\"Ford\",\"BMW\",\"Fiat\"]}';\n" +
        "\n" +
        "// Step 1: convert the JSON text into an object\n" +
        "\n" +
        "// Step 2: change the age\n" +
        "\n" +
        "// Step 3: show the name and the first car\n" +
        "\n" +
        "// Step 4: show the object as JSON text\n" +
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
        "<h2>JSON Practice</h2>\n" +
        "<p id=\"demo\"></p>\n" +
        "<pre id=\"json\"></pre>\n" +
        "\n" +
        "<script>\n" +
        "const text = '{\"name\":\"John\",\"age\":30,\"cars\":[\"Ford\",\"BMW\",\"Fiat\"]}';\n" +
        "\n" +
        "// Step 1: convert the JSON text into an object\n" +
        "const person = JSON.parse(text);\n" +
        "\n" +
        "// Step 2: change the age\n" +
        "person.age = 31;\n" +
        "\n" +
        "// Step 3: show the name and the first car\n" +
        "document.getElementById(\"demo\").innerHTML = person.name + \" drives a \" + person.cars[0];\n" +
        "\n" +
        "// Step 4: show the object as JSON text\n" +
        "document.getElementById(\"json\").innerHTML = JSON.stringify(person, null, 2);\n" +
        "</script>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasParse", label: "Parse <code class=\"w3-codespan\">text</code> into <code class=\"w3-codespan\">person</code>", pattern: "^(?:(?!\\/\\/)[^\\n])*\\b(?:const|let)\\s+person\\s*=\\s*JSON\\s*\\.\\s*parse\\s*\\(\\s*text\\s*\\)", flags: "m", linePattern: "\\bperson\\s*=\\s*JSON\\.parse\\b", lineFlags: "", noInline: true },
        { type: "regex", id: "hasAge", label: "Change <code class=\"w3-codespan\">person.age</code> to <strong>31</strong>", pattern: "^(?:(?!\\/\\/)[^\\n])*(?:\\bperson\\s*(?:\\.\\s*age\\b|\\[\\s*[\"'`]age[\"'`]\\s*\\])\\s*(?:=\\s*31\\b|\\+=\\s*1\\b|\\+\\+|=\\s*person\\s*\\.\\s*age\\s*\\+\\s*1\\b)|\\+\\+\\s*person\\s*\\.\\s*age\\b)", flags: "m", linePattern: "\\bperson\\s*(?:\\.\\s*age|\\[)|\\+\\+\\s*person\\b", lineFlags: "", noInline: true },
        { type: "regex", id: "hasShow", label: "Display the name and the first car in <code class=\"w3-codespan\">demo</code>", pattern: "^(?=[\\s\\S]*^(?:(?!\\/\\/)[^\\n])*(?:getElementById\\s*\\(\\s*[\"'`]demo[\"'`]\\s*\\)|querySelector\\s*\\(\\s*[\"'`]#demo[\"'`]\\s*\\)))(?=[\\s\\S]*^(?:(?!\\/\\/)[^\\n])*\\.(?:innerHTML|textContent|innerText)\\s*\\+?=)(?=[\\s\\S]*^(?:(?!\\/\\/)[^\\n])*(?:\\bperson\\s*\\.\\s*name\\b|\\{[^}]*\\bname\\b[^}]*\\}\\s*=\\s*person\\b))(?=[\\s\\S]*^(?:(?!\\/\\/)[^\\n])*(?:\\bcars\\s*\\[\\s*0\\s*\\]|\\bcars\\s*\\.\\s*at\\s*\\(\\s*0\\s*\\)|\\[\\s*[A-Za-z_$][\\w$]*\\s*(?:,[^\\]]*)?\\]\\s*=\\s*person\\s*\\.\\s*cars\\b))", flags: "m", linePattern: "\\bperson\\s*\\.\\s*name\\b|\\bcars\\s*\\[\\s*0\\s*\\]", lineFlags: "", noInline: true },
        { type: "regex", id: "hasStringify", label: "Display <code class=\"w3-codespan\">JSON.stringify(person)</code> in <code class=\"w3-codespan\">json</code>", pattern: "^(?=[\\s\\S]*^(?:(?!\\/\\/)[^\\n])*(?:getElementById\\s*\\(\\s*[\"'`]json[\"'`]\\s*\\)|querySelector\\s*\\(\\s*[\"'`]#json[\"'`]\\s*\\)))(?=[\\s\\S]*^(?:(?!\\/\\/)[^\\n])*\\bJSON\\s*\\.\\s*stringify\\s*\\(\\s*person\\b)(?=[\\s\\S]*^(?:(?!\\/\\/)[^\\n])*\\.(?:innerHTML|textContent|innerText)\\s*\\+?=)", flags: "m", linePattern: "JSON\\.stringify\\s*\\(", lineFlags: "", noInline: true }
      ],
      commonMistakes: [
        { pattern: "JSON\\.parse\\s*\\(\\s*person\\b", flags: "", msg: "<code class='w3-codespan'>JSON.parse()</code> takes the JSON text. Use <code class='w3-codespan'>JSON.parse(text)</code>." },
        { pattern: "\\bJSON\\.(?:Parse|Stringify)\\b|\\bJson\\.|\\bjson\\.(?:parse|stringify)\\b", flags: "", msg: "JavaScript is case-sensitive. Write <code class='w3-codespan'>JSON.parse()</code> and <code class='w3-codespan'>JSON.stringify()</code>." },
        { pattern: "\\bcars\\s*\\[\\s*1\\s*\\]", flags: "", msg: "Array indexes start at 0. The first car is <code class='w3-codespan'>person.cars[0]</code>." },
        { pattern: "JSON\\.stringify\\s*\\(\\s*text\\b", flags: "", msg: "Convert the object, not the text: <code class='w3-codespan'>JSON.stringify(person)</code>." }
      ]
    }
  ]
};
