window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "temporal_trip",
      intro:
        "Inside the <code class='w3-codespan'>&lt;script&gt;</code> element, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Use <code class='w3-codespan'>Temporal.PlainDate.from()</code> to create a constant <code class='w3-codespan'>start</code> for <strong>2026-05-17</strong></li>" +
        "<li style='margin-top:8px'>Use <code class='w3-codespan'>add()</code> to create a constant <code class='w3-codespan'>end</code> that is <strong>10</strong> days after <code class='w3-codespan'>start</code></li>" +
        "<li style='margin-top:8px'>Use <code class='w3-codespan'>until()</code> to create a constant <code class='w3-codespan'>trip</code> from <code class='w3-codespan'>start</code> to <code class='w3-codespan'>end</code></li>" +
        "<li style='margin-top:8px'>Display both dates (use <code class='w3-codespan'>toString()</code>) and <code class='w3-codespan'>trip.days</code> in the element with <code class='w3-codespan'>id=\"demo\"</code></li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The page should show: <strong>2026-05-17 to 2026-05-27 is 10 days</strong></p>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h2>My Temporal Trip</h2>\n" +
        "<p id=\"demo\"></p>\n" +
        "\n" +
        "<script>\n" +
        "if (typeof Temporal === \"undefined\") {\n" +
        "  document.getElementById(\"demo\").innerHTML = \"Your browser does not support Temporal yet.\";\n" +
        "}\n" +
        "\n" +
        "// Step 1: the start date\n" +
        "\n" +
        "// Step 2: the end date\n" +
        "\n" +
        "// Step 3: the length of the trip\n" +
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
        "<h2>My Temporal Trip</h2>\n" +
        "<p id=\"demo\"></p>\n" +
        "\n" +
        "<script>\n" +
        "if (typeof Temporal === \"undefined\") {\n" +
        "  document.getElementById(\"demo\").innerHTML = \"Your browser does not support Temporal yet.\";\n" +
        "}\n" +
        "\n" +
        "// Step 1: the start date\n" +
        "const start = Temporal.PlainDate.from(\"2026-05-17\");\n" +
        "\n" +
        "// Step 2: the end date\n" +
        "const end = start.add({ days: 10 });\n" +
        "\n" +
        "// Step 3: the length of the trip\n" +
        "const trip = start.until(end);\n" +
        "\n" +
        "// Step 4: show the result\n" +
        "document.getElementById(\"demo\").innerHTML = start.toString() + \" to \" + end.toString() + \" is \" + trip.days + \" days\";\n" +
        "</script>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasStart", label: "Create <code class=\"w3-codespan\">start</code> for <strong>2026-05-17</strong>", pattern: "^(?:(?!\\/\\/)[^\\n])*\\b(?:const|let)\\s+start\\s*=\\s*(?:Temporal\\s*\\.\\s*PlainDate\\s*\\.\\s*from\\s*\\(\\s*(?:[\"'`]2026-05-17[\"'`]|\\{(?=[^}]*\\byear\\s*:\\s*2026\\b)(?=[^}]*\\bmonth\\s*:\\s*5\\b)(?=[^}]*\\bday\\s*:\\s*17\\b))|new\\s+Temporal\\s*\\.\\s*PlainDate\\s*\\(\\s*2026\\s*,\\s*5\\s*,\\s*17\\s*\\))", flags: "m", linePattern: "\\b(?:const|let)\\s+start\\b", lineFlags: "", noInline: true },
        { type: "regex", id: "hasEnd", label: "Create <code class=\"w3-codespan\">end</code> with <code class=\"w3-codespan\">add()</code>", pattern: "^(?:(?!\\/\\/)[^\\n])*\\b(?:const|let)\\s+end\\s*=\\s*start\\s*\\.\\s*add\\s*\\(\\s*(?:\\{\\s*days\\s*:\\s*10\\s*,?\\s*\\}|[\"'`][Pp]10[Dd][\"'`]|Temporal\\s*\\.\\s*Duration\\s*\\.\\s*from\\s*\\(\\s*(?:\\{\\s*days\\s*:\\s*10\\s*,?\\s*\\}|[\"'`][Pp]10[Dd][\"'`])\\s*\\)|new\\s+Temporal\\s*\\.\\s*Duration\\s*\\(\\s*0\\s*,\\s*0\\s*,\\s*0\\s*,\\s*10\\s*\\))\\s*\\)|^(?:(?!\\/\\/)[^\\n])*\\b(?:const|let)\\s+(\\w+)\\s*=\\s*(?:\\{\\s*days\\s*:\\s*10\\s*,?\\s*\\}|[\"'`][Pp]10[Dd][\"'`]|Temporal\\s*\\.\\s*Duration\\s*\\.\\s*from\\s*\\(\\s*(?:\\{\\s*days\\s*:\\s*10\\s*,?\\s*\\}|[\"'`][Pp]10[Dd][\"'`])\\s*\\)|new\\s+Temporal\\s*\\.\\s*Duration\\s*\\(\\s*0\\s*,\\s*0\\s*,\\s*0\\s*,\\s*10\\s*\\))[\\s\\S]*^(?:(?!\\/\\/)[^\\n])*\\b(?:const|let)\\s+end\\s*=\\s*start\\s*\\.\\s*add\\s*\\(\\s*\\1\\s*\\)", flags: "m", linePattern: "\\b(?:const|let)\\s+end\\b", lineFlags: "", noInline: true },
        { type: "regex", id: "hasTrip", label: "Create <code class=\"w3-codespan\">trip</code> with <code class=\"w3-codespan\">until()</code>", pattern: "^(?:(?!\\/\\/)[^\\n])*\\b(?:const|let)\\s+trip\\s*=\\s*(?:start\\s*\\.\\s*until\\s*\\(\\s*end\\s*[,)]|end\\s*\\.\\s*since\\s*\\(\\s*start\\s*[,)])", flags: "m", linePattern: "\\b(?:const|let)\\s+trip\\b", lineFlags: "", noInline: true },
        { type: "regex", id: "hasOutput", label: "Display the dates and <code class=\"w3-codespan\">trip.days</code>", pattern: "^(?![\\s\\S]*(?:^|\\n)(?:(?!\\/\\/)[^\\n])*(?:\\b(?:start|end|trip)\\s*\\+(?![+=])|\\+\\s*(?:start|end|trip)\\b(?!\\s*[.(\\[])))[\\s\\S]*(?:^|\\n)(?:(?!\\/\\/)[^\\n])*\\btrip\\s*\\.\\s*(?:days\\b|total\\s*\\()", flags: "", linePattern: "\\btrip\\.(?:days|total)\\b", lineFlags: "", noInline: true }
      ],
      commonMistakes: [
        { pattern: "^(?:(?!\\/\\/)[^\\n])*(?:\\b(?:start|end|trip)\\s*\\+(?![+=])|\\+\\s*(?:start|end|trip)\\b(?!\\s*[.(\\[]))", flags: "m", msg: "A Temporal object cannot be joined to a string with <code class='w3-codespan'>+</code> (it throws a TypeError). Call <code class='w3-codespan'>toString()</code> first, like <code class='w3-codespan'>start.toString()</code>, or use a template literal." },
        { pattern: "\\.add\\s*\\(\\s*10\\s*\\)", flags: "", msg: "<code class='w3-codespan'>add()</code> takes a duration object: <code class='w3-codespan'>start.add({ days: 10 })</code>." },
        { pattern: "\\.add\\s*\\(\\s*\\{\\s*day\\s*:|\\btrip\\.day\\b", flags: "", msg: "Duration units are plural. Write <code class='w3-codespan'>{ days: 10 }</code> and <code class='w3-codespan'>trip.days</code>." },
        { pattern: "\\bend\\.until\\s*\\(\\s*start\\s*\\)", flags: "", msg: "<code class='w3-codespan'>end.until(start)</code> gives a negative duration. Use <code class='w3-codespan'>start.until(end)</code>." }
      ]
    }
  ]
};
