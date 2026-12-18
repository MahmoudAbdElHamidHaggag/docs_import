window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "union_all",
      intro:
        "Inside the editor, write one SQL statement that completes the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Select the <code class='w3-codespan'>City</code> of the <code class='w3-codespan'>Customers</code> from <code class='w3-codespan'>'UK'</code></li>" +
        "<li style='margin-top:8px'>Combine it with the <code class='w3-codespan'>City</code> of the <code class='w3-codespan'>Suppliers</code> from <code class='w3-codespan'>'UK'</code>, using <code class='w3-codespan'>UNION ALL</code></li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The result should show <strong>9 rows</strong> and <strong>1 column</strong>.</p>",
      starter:
        "-- Write your SQL statement below\n" +
        "\n",
      solution:
        "-- Write your SQL statement below\n" +
        "SELECT City FROM Customers\n" +
        "WHERE Country = 'UK'\n" +
        "UNION ALL\n" +
        "SELECT City FROM Suppliers\n" +
        "WHERE Country = 'UK';\n",
      expectedSql: "SELECT City FROM Customers WHERE Country = 'UK' UNION ALL SELECT City FROM Suppliers WHERE Country = 'UK';",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "citiesCustomers",
          label: "Select the <strong>City</strong> of <strong>Customers</strong> from UK",
          pattern: "^[^-#\\n]*(?=[\\s\\S]*?\\bcity\\b)(?=[\\s\\S]*?\\bcustomers\\b)(?=[\\s\\S]*?\\bcountry\\b)(?=[\\s\\S]*?\\buk\\b)",
          flags: "im",
          linePattern: "\\b(city|country)\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "union",
          label: "Combine with <strong>UNION ALL</strong> and the <strong>City</strong> of <strong>Suppliers</strong>",
          pattern: "^[^-#\\n]*(?=[\\s\\S]*?\\bunion\\s+all\\b)(?=[\\s\\S]*?\\bsuppliers\\b)",
          flags: "im",
          linePattern: "\\bunion\\s+all\\b",
          lineFlags: "i"
        }
      ],
      commonMistakes: [
        { pattern: "^\\s*--.*\\b(select|from|where)\\b", flags: "im", msg: "Your statement looks <strong>commented out</strong>. Remove the <code class='w3-codespan'>--</code> at the start of the line." }
      ]
    }
  ]
};
