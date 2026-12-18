window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "count",
      intro:
        "Inside the editor, write one SQL statement that completes the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Use <code class='w3-codespan'>COUNT()</code> to count the rows and name the result <code class='w3-codespan'>TotalCustomers</code></li>" +
        "<li style='margin-top:8px'>Read it from the <code class='w3-codespan'>Customers</code> table</li>" +
        "<li style='margin-top:8px'>Only include rows where <code class='w3-codespan'>Country</code> is 'Germany'</li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The result should show <strong>1 row</strong> and <strong>1 column</strong>.</p>",
      starter:
        "-- Write your SQL statement below\n" +
        "\n",
      solution:
        "-- Write your SQL statement below\n" +
        "SELECT COUNT(*) AS TotalCustomers\n" +
        "FROM Customers\n" +
        "WHERE Country = 'Germany';\n",
      expectedSql: "SELECT COUNT(*) AS TotalCustomers FROM Customers WHERE Country = 'Germany';",
      strictNames: true,
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "aggregate",
          label: "Use <strong>COUNT()</strong> and name the result <strong>TotalCustomers</strong>",
          pattern: "^[^-\\n]*\\bselect\\b[\\s\\S]*?\\bcount\\s*\\(\\s*(\\*|1|(all\\s+)?(\\w+\\.)?[\\[\"]?\\w+[\\]\"]?)\\s*\\)\\s*(as\\s+)?['\"\\[]?TotalCustomers\\b",
          flags: "im",
          linePattern: "\\bcount\\s*\\(",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "fromTable",
          label: "Read it <strong>FROM Customers</strong>",
          pattern: "^[^-\\n]*\\bfrom\\s+([\\[\"]?dbo[\\]\"]?\\.)?[\\[\"]?customers\\b",
          flags: "im",
          linePattern: "\\bfrom\\s+([\\[\"]?dbo[\\]\"]?\\.)?[\\[\"]?customers\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "where",
          label: "Filter with <strong>WHERE Country</strong>",
          pattern: "^[^-\\n]*\\bwhere\\b[\\s\\S]*?(\\bcountry[\\]\"]?[\\s\\S]*?'germany'|'germany'[\\s\\S]*?\\bcountry\\b)",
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
