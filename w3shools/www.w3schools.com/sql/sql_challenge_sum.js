window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "sum",
      intro:
        "Inside the editor, write one SQL statement that completes the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Use <code class='w3-codespan'>SUM()</code> to add up the <code class='w3-codespan'>Quantity</code> values and name the result <code class='w3-codespan'>TotalQuantity</code></li>" +
        "<li style='margin-top:8px'>Read it from the <code class='w3-codespan'>OrderDetails</code> table</li>" +
        "<li style='margin-top:8px'>Only include rows where <code class='w3-codespan'>ProductID</code> is 11</li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The result should show <strong>1 row</strong> and <strong>1 column</strong>.</p>",
      starter:
        "-- Write your SQL statement below\n" +
        "\n",
      solution:
        "-- Write your SQL statement below\n" +
        "SELECT SUM(quantity) AS TotalQuantity\n" +
        "FROM OrderDetails\n" +
        "WHERE ProductID = 11;\n",
      expectedSql: "SELECT SUM(quantity) AS TotalQuantity FROM OrderDetails WHERE ProductID = 11;",
      strictNames: true,
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "aggregate",
          label: "Use <strong>SUM()</strong> and name the result <strong>TotalQuantity</strong>",
          pattern: "^[^-\\n]*\\bselect\\b[\\s\\S]*?\\bsum\\s*\\(\\s*(all\\s+)?(\\w+\\.)?[\\[\"]?quantity[\\]\"]?\\s*\\)\\s*(as\\s+)?['\"\\[]?TotalQuantity\\b",
          flags: "im",
          linePattern: "\\bsum\\s*\\(",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "fromTable",
          label: "Read it <strong>FROM OrderDetails</strong>",
          pattern: "^[^-\\n]*\\bfrom\\s+([\\[\"]?dbo[\\]\"]?\\.)?[\\[\"]?orderdetails\\b",
          flags: "im",
          linePattern: "\\bfrom\\s+([\\[\"]?dbo[\\]\"]?\\.)?[\\[\"]?orderdetails\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "where",
          label: "Filter with <strong>WHERE ProductID</strong>",
          pattern: "^[^-\\n]*\\bwhere\\b[\\s\\S]*?(\\bProductID[\\]\"]?[\\s\\S]*?\\b11\\b|\\b11\\b[\\s\\S]*?\\bProductID\\b)",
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
