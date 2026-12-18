window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "dates_add_days",
      intro:
        "Inside the <code class='w3-codespan'>&lt;script&gt;</code> element, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Create a date <code class='w3-codespan'>d</code> for <strong>January 15, 2025</strong> with <code class='w3-codespan'>new Date(year, month, day)</code>. January is month <strong>0</strong></li>" +
        "<li style='margin-top:8px'>Add <strong>20</strong> days to <code class='w3-codespan'>d</code> with <code class='w3-codespan'>setDate()</code> and <code class='w3-codespan'>getDate()</code></li>" +
        "<li style='margin-top:8px'>Store the weekday name in <code class='w3-codespan'>day</code>, using <code class='w3-codespan'>days</code> and <code class='w3-codespan'>getDay()</code></li>" +
        "<li style='margin-top:8px'>Store the month name in <code class='w3-codespan'>month</code>, using <code class='w3-codespan'>months</code> and <code class='w3-codespan'>getMonth()</code></li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The page should show: <strong>Tuesday, February 4, 2025</strong></p>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h2>JavaScript Dates</h2>\n" +
        "<p id=\"demo\"></p>\n" +
        "\n" +
        "<script>\n" +
        "const days = [\"Sunday\", \"Monday\", \"Tuesday\", \"Wednesday\", \"Thursday\", \"Friday\", \"Saturday\"];\n" +
        "const months = [\"January\", \"February\", \"March\", \"April\", \"May\", \"June\",\n" +
        "  \"July\", \"August\", \"September\", \"October\", \"November\", \"December\"];\n" +
        "\n" +
        "// Step 1: create the date\n" +
        "\n" +
        "// Step 2: add 20 days\n" +
        "\n" +
        "// Step 3: get the weekday name\n" +
        "\n" +
        "// Step 4: get the month name\n" +
        "\n" +
        "document.getElementById(\"demo\").innerHTML = day + \", \" + month + \" \" + d.getDate() + \", \" + d.getFullYear();\n" +
        "</script>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h2>JavaScript Dates</h2>\n" +
        "<p id=\"demo\"></p>\n" +
        "\n" +
        "<script>\n" +
        "const days = [\"Sunday\", \"Monday\", \"Tuesday\", \"Wednesday\", \"Thursday\", \"Friday\", \"Saturday\"];\n" +
        "const months = [\"January\", \"February\", \"March\", \"April\", \"May\", \"June\",\n" +
        "  \"July\", \"August\", \"September\", \"October\", \"November\", \"December\"];\n" +
        "\n" +
        "// Step 1: create the date\n" +
        "const d = new Date(2025, 0, 15);\n" +
        "\n" +
        "// Step 2: add 20 days\n" +
        "d.setDate(d.getDate() + 20);\n" +
        "\n" +
        "// Step 3: get the weekday name\n" +
        "let day = days[d.getDay()];\n" +
        "\n" +
        "// Step 4: get the month name\n" +
        "let month = months[d.getMonth()];\n" +
        "\n" +
        "document.getElementById(\"demo\").innerHTML = day + \", \" + month + \" \" + d.getDate() + \", \" + d.getFullYear();\n" +
        "</script>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasNewDate", label: "Create <code class=\"w3-codespan\">d</code> for January 15, 2025", pattern: "^(?:(?!\\/\\/)[^\\n])*\\b(?:const|let)\\s+d\\s*=\\s*new\\s+Date\\s*\\(\\s*2025\\s*,\\s*0\\s*,\\s*15\\s*\\)", flags: "m", linePattern: "\\b(?:const|let)\\s+d\\s*=", lineFlags: "", noInline: true },
        { type: "regex", id: "hasAddDays", label: "Add 20 days with <code class=\"w3-codespan\">setDate()</code>", pattern: "^(?:(?!\\/\\/)[^\\n])*\\bd\\.setDate\\s*\\(\\s*(?:d\\.getDate\\s*\\(\\s*\\)\\s*\\+\\s*20|20\\s*\\+\\s*d\\.getDate\\s*\\(\\s*\\))\\s*\\)|^(?:(?!\\/\\/)[^\\n])*\\b(?:const|let)\\s+([A-Za-z_$][\\w$]*)\\s*=\\s*(?:d\\.getDate\\s*\\(\\s*\\)\\s*\\+\\s*20\\b|20\\s*\\+\\s*d\\.getDate\\s*\\(\\s*\\))[\\s\\S]*^(?:(?!\\/\\/)[^\\n])*\\bd\\.setDate\\s*\\(\\s*\\1\\s*\\)", flags: "m", linePattern: "\\.setDate\\s*\\(", lineFlags: "", noInline: true },
        { type: "regex", id: "hasDayName", label: "Store the weekday name in <code class=\"w3-codespan\">day</code>", pattern: "^(?=[\\s\\S]*\\n(?:(?!\\/\\/)[^\\n])*\\bd\\.getDay\\s*\\(\\s*\\))[\\s\\S]*\\n(?:(?!\\/\\/)[^\\n])*\\b(?:const|let)\\s+day\\s*=\\s*days\\[\\s*(?:d\\.getDay\\s*\\(\\s*\\)|[A-Za-z_$][\\w$]*)\\s*\\]", flags: "", linePattern: "\\b(?:const|let)\\s+day\\s*=", lineFlags: "", noInline: true },
        { type: "regex", id: "hasMonthName", label: "Store the month name in <code class=\"w3-codespan\">month</code>", pattern: "^(?=[\\s\\S]*\\n(?:(?!\\/\\/)[^\\n])*\\bd\\.getMonth\\s*\\(\\s*\\))[\\s\\S]*\\n(?:(?!\\/\\/)[^\\n])*\\b(?:const|let)\\s+month\\s*=\\s*months\\[\\s*(?:d\\.getMonth\\s*\\(\\s*\\)|[A-Za-z_$][\\w$]*)\\s*\\]", flags: "", linePattern: "\\b(?:const|let)\\s+month\\s*=", lineFlags: "", noInline: true }
      ],
      commonMistakes: [
        { pattern: "new\\s+Date\\s*\\(\\s*2025\\s*,\\s*1\\s*,\\s*15\\s*\\)", flags: "", msg: "JavaScript counts months from 0. January is month <strong>0</strong>, not 1." },
        { pattern: "new\\s+Date\\s*\\(\\s*[\"'`]", flags: "", msg: "Use numbers, not a date string: <code class='w3-codespan'>new Date(year, month, day)</code>. A string like \"2025-01-15\" is read as UTC time, and can show a different day in your time zone." },
        { pattern: "\\.setDate\\s*\\(\\s*20\\s*\\)", flags: "", msg: "<code class='w3-codespan'>setDate(20)</code> sets the day of the month to 20. To add 20 days, add 20 to <code class='w3-codespan'>d.getDate()</code>." },
        { pattern: "\\bd\\.getDay\\s*\\(\\s*\\)\\s*\\+\\s*20|\\bdays\\[\\s*d\\.getDate\\s*\\(", flags: "", msg: "<code class='w3-codespan'>getDate()</code> is the day of the month (1-31). <code class='w3-codespan'>getDay()</code> is the day of the week (0-6)." }
      ]
    }
  ]
};
