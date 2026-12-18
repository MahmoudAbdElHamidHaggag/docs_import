window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "where",
      intro:
        "Inside the editor, write one SQL statement that completes the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Select the <code class='w3-codespan'>CustomerName</code> and <code class='w3-codespan'>City</code> columns from the <code class='w3-codespan'>Customers</code> table</li>" +
        "<li style='margin-top:8px'>Keep only the customers whose <code class='w3-codespan'>Country</code> is <code class='w3-codespan'>'Mexico'</code></li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The result should show <strong>5 rows</strong> and <strong>2 columns</strong>.</p>",
      starter:
        "-- Write your SQL statement below\n" +
        "\n",
      solution:
        "-- Write your SQL statement below\n" +
        "SELECT CustomerName, City\n" +
        "FROM Customers\n" +
        "WHERE Country = 'Mexico';\n",
      expectedSql: "SELECT CustomerName, City FROM Customers WHERE Country = 'Mexico';",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "selectFrom",
          label: "Select <strong>CustomerName</strong> and <strong>City</strong> <strong>FROM Customers</strong>",
          pattern: "^[^-\\n]*\\bselect\\b[\\s\\S]*?\\b(customername\\b[\\s\\S]*?\\bcity|city\\b[\\s\\S]*?\\bcustomername)\\b[\\s\\S]*?\\bfrom\\s+([\\[\"]?dbo[\\]\"]?\\.)?[\\[\"]?customers\\b",
          flags: "im",
          linePattern: "\\b(customername|city|from)\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "whereMexico",
          label: "Filter with <strong>WHERE Country = 'Mexico'</strong>",
          pattern: "^[^-\\n]*\\bwhere\\b[\\s\\S]*\\bcountry\\b[\\s\\S]*\\bmexico\\b|^[^-\\n]*\\bwhere\\b[\\s\\S]*\\bmexico\\b[\\s\\S]*\\bcountry\\b",
          flags: "im",
          linePattern: "\\bwhere\\b",
          lineFlags: "i"
        }
      ],
      commonMistakes: [
        { pattern: "^\\s*--.*\\b(select|from|where)\\b", flags: "im", msg: "Your statement looks <strong>commented out</strong>. Remove the <code class='w3-codespan'>--</code> at the start of the line." }
      ]
    }
  ]
};
