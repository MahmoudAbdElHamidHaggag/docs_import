window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "or",
      intro:
        "Inside the editor, write one SQL statement that completes the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Select <code class='w3-codespan'>CustomerName</code> and <code class='w3-codespan'>Country</code> from the <code class='w3-codespan'>Customers</code> table</li>" +
        "<li style='margin-top:8px'>Keep the customers whose <code class='w3-codespan'>Country</code> is <code class='w3-codespan'>'Spain'</code> <em>or</em> <code class='w3-codespan'>'Italy'</code></li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The result should show <strong>8 rows</strong> and <strong>2 columns</strong>.</p>",
      starter:
        "-- Write your SQL statement below\n" +
        "\n",
      solution:
        "-- Write your SQL statement below\n" +
        "SELECT CustomerName, Country\n" +
        "FROM Customers\n" +
        "WHERE Country = 'Spain'\n" +
        "   OR Country = 'Italy';\n",
      expectedSql: "SELECT CustomerName, Country FROM Customers WHERE Country = 'Spain' OR Country = 'Italy';",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "selectFrom",
          label: "Select <strong>CustomerName</strong> and <strong>Country</strong> <strong>FROM Customers</strong>",
          pattern: "^[^-#\\n]*\\bselect\\b[\\s\\S]*?\\b(customername\\b[\\s\\S]*?\\bcountry|country\\b[\\s\\S]*?\\bcustomername)\\b[\\s\\S]*?\\bfrom\\s+([`]?\\w+[`]?\\.)?[`]?customers[`]?\\b",
          flags: "im",
          linePattern: "\\b(customername|from)\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "whereOr",
          label: "Combine the two countries with <strong>OR</strong>",
          pattern: "^[^-#\\n]*\\bwhere\\b(?=[\\s\\S]*\\bspain\\b)(?=[\\s\\S]*\\bitaly\\b)(?=[\\s\\S]*\\bcountry\\b)[\\s\\S]*(\\bor\\b|\\|\\|)",
          flags: "im",
          linePattern: "\\b(where|or)\\b",
          lineFlags: "i"
        }
      ],
      commonMistakes: [
        { pattern: "^\\s*--.*\\b(select|from|where)\\b", flags: "im", msg: "Your statement looks <strong>commented out</strong>. Remove the <code class='w3-codespan'>--</code> at the start of the line." }
      ]
    }
  ]
};
