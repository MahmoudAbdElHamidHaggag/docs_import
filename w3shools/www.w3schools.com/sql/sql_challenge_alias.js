window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "alias",
      intro:
        "Inside the editor, write one SQL statement that completes the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Select only the <code class='w3-codespan'>CustomerName</code> and <code class='w3-codespan'>City</code> columns</li>" +
        "<li style='margin-top:8px'>Give <code class='w3-codespan'>CustomerName</code> the alias <code class='w3-codespan'>Customer</code></li>" +
        "<li style='margin-top:8px'>Read them from the <code class='w3-codespan'>Customers</code> table</li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The result should show <strong>91 rows</strong> and <strong>2 columns</strong>, and the first column should be named <strong>Customer</strong>.</p>",
      starter:
        "-- Write your SQL statement below\n" +
        "\n",
      solution:
        "-- Write your SQL statement below\n" +
        "SELECT CustomerName AS Customer, City\n" +
        "FROM Customers;\n",
      expectedSql: "SELECT CustomerName AS Customer, City FROM Customers;",
      strictNames: true,
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "selectCols",
          label: "Select the <strong>CustomerName</strong> and <strong>City</strong> columns",
          pattern: "^[^-\\n]*\\bselect\\b[\\s\\S]*?\\b(customername\\b[\\s\\S]*?\\bcity|city\\b[\\s\\S]*?\\bcustomername)\\b",
          flags: "im",
          linePattern: "\\b(customername|city)\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "aliasCust",
          label: "Name the column <strong>AS Customer</strong>",
          pattern: "^[^-\\n]*(\\bcustomername\\b[\\]'\"]?\\s+(as\\s+)?['\"\\[]?customer\\b|\\bcustomer\\b['\"\\]]?\\s*=\\s*\\[?customername\\b)",
          flags: "im",
          linePattern: "\\bcustomer\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "fromCustomers",
          label: "Read them <strong>FROM Customers</strong>",
          pattern: "^[^-\\n]*\\bfrom\\s+([\\[\"]?dbo[\\]\"]?\\.)?[\\[\"]?customers\\b",
          flags: "im",
          linePattern: "\\bfrom\\s+(\\[?dbo\\]?\\.)?\\[?customers\\b",
          lineFlags: "i"
        }
      ],
      commonMistakes: [
        { pattern: "^\\s*--.*\\b(select|from|where)\\b", flags: "im", msg: "Your statement looks <strong>commented out</strong>. Remove the <code class='w3-codespan'>--</code> at the start of the line." }
      ]
    }
  ]
};
