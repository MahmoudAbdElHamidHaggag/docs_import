window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "objects_person",
      intro:
        "Inside the <code class='w3-codespan'>&lt;script&gt;</code> element, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Create an object named <code class='w3-codespan'>person</code> with <code class='w3-codespan'>firstName</code> <strong>\"John\"</strong>, <code class='w3-codespan'>lastName</code> <strong>\"Doe\"</strong> and <code class='w3-codespan'>age</code> <strong>50</strong></li>" +
        "<li style='margin-top:8px'>Add a method named <code class='w3-codespan'>fullName</code> that returns <code class='w3-codespan'>this.firstName</code> and <code class='w3-codespan'>this.lastName</code> with a space between them</li>" +
        "<li style='margin-top:8px'>Change the <code class='w3-codespan'>age</code> of <code class='w3-codespan'>person</code> to <strong>51</strong></li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The page should show: <strong>John Doe is 51</strong></p>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h2>My Object</h2>\n" +
        "<p id=\"demo\"></p>\n" +
        "\n" +
        "<script>\n" +
        "// Steps 1-2: the person object\n" +
        "\n" +
        "// Step 3: change the age\n" +
        "\n" +
        "// Show the result\n" +
        "document.getElementById(\"demo\").innerHTML = person.fullName() + \" is \" + person.age;\n" +
        "</script>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h2>My Object</h2>\n" +
        "<p id=\"demo\"></p>\n" +
        "\n" +
        "<script>\n" +
        "// Steps 1-2: the person object\n" +
        "const person = {\n" +
        "  firstName: \"John\",\n" +
        "  lastName: \"Doe\",\n" +
        "  age: 50,\n" +
        "  fullName: function() {\n" +
        "    return this.firstName + \" \" + this.lastName;\n" +
        "  }\n" +
        "};\n" +
        "\n" +
        "// Step 3: change the age\n" +
        "person.age = 51;\n" +
        "\n" +
        "// Show the result\n" +
        "document.getElementById(\"demo\").innerHTML = person.fullName() + \" is \" + person.age;\n" +
        "</script>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasPerson", label: "Object <code class=\"w3-codespan\">person</code> with three properties", pattern: "^(?![\\s\\S]*^(?:(?!\\/\\/)[^\\n])*[\"'`]?\\b(?:firstName|lastName|age)[\"'`]?\\s*:\\s*(?:[\"'`][^\"'`\\n]*[\"'`]|\\d+)\\s*;)(?=[\\s\\S]*^(?:(?!\\/\\/)[^\\n])*\\bperson\\s*=\\s*(?:\\{|new\\s+Object\\b))(?=[\\s\\S]*^(?:(?!\\/\\/)[^\\n])*(?:[\"'`]?\\bfirstName[\"'`]?\\s*:|\\bperson\\s*(?:\\.\\s*firstName|\\[\\s*[\"'`]firstName[\"'`]\\s*\\])\\s*=)\\s*[\"'`]John[\"'`])(?=[\\s\\S]*^(?:(?!\\/\\/)[^\\n])*(?:[\"'`]?\\blastName[\"'`]?\\s*:|\\bperson\\s*(?:\\.\\s*lastName|\\[\\s*[\"'`]lastName[\"'`]\\s*\\])\\s*=)\\s*[\"'`]Doe[\"'`])(?=[\\s\\S]*^(?:(?!\\/\\/)[^\\n])*(?:[\"'`]?\\bage[\"'`]?\\s*:|\\bperson\\s*(?:\\.\\s*age|\\[\\s*[\"'`]age[\"'`]\\s*\\])\\s*=)\\s*50\\b)", flags: "m", linePattern: "\\bperson\\s*=\\s*(?:\\{|new\\b)|^\\s*[\"'`]?(?:firstName|lastName|age)[\"'`]?\\s*:", lineFlags: "", noInline: true },
        { type: "regex", id: "hasMethod", label: "Method <code class=\"w3-codespan\">fullName</code> returns the full name", pattern: "^(?:(?!\\/\\/)[^\\n])*(?:[\"'`]?\\bfullName[\"'`]?\\s*(?::\\s*function\\s*\\(\\s*\\)|\\(\\s*\\))|\\bperson\\s*\\.\\s*fullName\\s*=\\s*function\\s*\\(\\s*\\))\\s*\\{[^}]*?\\breturn\\s*\\(?\\s*(?:(?:this|person)\\s*\\.\\s*firstName\\s*\\+\\s*[\"'`] [\"'`]\\s*\\+\\s*(?:this|person)\\s*\\.\\s*lastName\\b|`\\$\\{\\s*(?:this|person)\\s*\\.\\s*firstName\\s*\\} \\$\\{\\s*(?:this|person)\\s*\\.\\s*lastName\\s*\\}`)", flags: "m", linePattern: "\\bfullName[\"'`]?\\s*(?::|=|\\(\\s*\\)\\s*\\{)|\\breturn\\b", lineFlags: "", noInline: true },
        { type: "regex", id: "hasChangeAge", label: "Change the <code class=\"w3-codespan\">age</code> to <strong>51</strong>", pattern: "^(?:(?!\\/\\/)[^\\n])*(?:\\bperson\\s*(?:\\.\\s*age|\\[\\s*[\"'`]age[\"'`]\\s*\\])\\s*(?:=\\s*51\\b|\\+\\+|\\+=\\s*1\\b|=\\s*person\\s*(?:\\.\\s*age|\\[\\s*[\"'`]age[\"'`]\\s*\\])\\s*\\+\\s*1\\b)|\\+\\+\\s*person\\s*(?:\\.\\s*age|\\[\\s*[\"'`]age[\"'`]\\s*\\]))", flags: "m", linePattern: "\\bperson\\s*(?:\\.\\s*age|\\[\\s*[\"'`]age[\"'`]\\s*\\])\\s*(?:=(?!=)|\\+)|\\+\\+\\s*person\\b", lineFlags: "", noInline: true }
      ],
      commonMistakes: [
        { pattern: "^\\s*(?:firstName|lastName|age)\\s*=(?!=)", flags: "m", msg: "Inside an object, write a colon between the name and the value: <code class='w3-codespan'>firstName: \"John\"</code>." },
        { pattern: "\\bfirstName\\s*:\\s*[\"'`]John[\"'`]\\s*;", flags: "", msg: "Separate the properties of an object with commas, not semicolons." },
        { pattern: "\\breturn\\s+\\(?\\s*firstName\\b|\\$\\{\\s*firstName\\b", flags: "", msg: "Inside a method, use <code class='w3-codespan'>this.firstName</code> to get a property of the object." },
        { pattern: "\\bfullName[\"'`]?\\s*:\\s*\\(\\s*\\)\\s*=>", flags: "", msg: "An arrow function has no <code class='w3-codespan'>this</code> of its own. Write the method as <code class='w3-codespan'>fullName: function() { ... }</code>." },
        { pattern: "\\b(?:this|person)\\s*\\.\\s*firstName\\s*\\+\\s*(?:this|person)\\s*\\.\\s*lastName\\b|\\$\\{\\s*(?:this|person)\\s*\\.\\s*firstName\\s*\\}\\$\\{", flags: "", msg: "Put a space between the names: <code class='w3-codespan'>this.firstName + \" \" + this.lastName</code>." },
        { pattern: "\\bperson\\s*\\.\\s*age\\s*==\\s*51\\b", flags: "", msg: "Use one <code class='w3-codespan'>=</code> to change a value. <code class='w3-codespan'>==</code> compares values." }
      ]
    }
  ]
};
