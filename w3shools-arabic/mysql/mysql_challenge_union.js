window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "union",
      intro:
        "Inside the editor, write one SQL statement that completes the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Select the <code class='w3-codespan'>City</code> of the <code class='w3-codespan'>Customers</code> from <code class='w3-codespan'>'Germany'</code></li>" +
        "<li style='margin-top:8px'>Combine it with the <code class='w3-codespan'>City</code> of the <code class='w3-codespan'>Suppliers</code> from <code class='w3-codespan'>'Germany'</code>, using <code class='w3-codespan'>UNION</code></li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The result should show <strong>13 rows</strong> and <strong>1 column</strong>.</p>",
      starter:
        "-- Write your SQL statement below\n" +
        "\n",
      solution:
        "-- Write your SQL statement below\n" +
        "SELECT City FROM Customers\n" +
        "WHERE Country = 'Germany'\n" +
        "UNION\n" +
        "SELECT City FROM Suppliers\n" +
        "WHERE Country = 'Germany';\n",
      expectedSql: "SELECT City FROM Customers WHERE Country = 'Germany' UNION SELECT City FROM Suppliers WHERE Country = 'Germany';",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "citiesCustomers",
          label: "Select the <strong>City</strong> of <strong>Customers</strong> from Germany",
          pattern: "^[^-#\\n]*(?=[\\s\\S]*?\\bcity\\b)(?=[\\s\\S]*?\\bcustomers\\b)(?=[\\s\\S]*?\\bcountry\\b)(?=[\\s\\S]*?\\bgermany\\b)",
          flags: "im",
          linePattern: "\\b(city|country)\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "union",
          label: "Combine with <strong>UNION</strong> and the <strong>City</strong> of <strong>Suppliers</strong>",
          pattern: "^[^-#\\n]*(?=[\\s\\S]*?\\bunion\\b(?!\\s+all\\b))(?=[\\s\\S]*?\\bsuppliers\\b)",
          flags: "im",
          linePattern: "\\bunion\\b",
          lineFlags: "i"
        }
      ],
      commonMistakes: [
        { pattern: "^\\s*--.*\\b(select|from|where)\\b", flags: "im", msg: "Your statement looks <strong>commented out</strong>. Remove the <code class='w3-codespan'>--</code> at the start of the line." }
      ]
    }
  ]
};
