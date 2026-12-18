window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "join_cross",
      intro:
        "Inside the editor, write one SQL statement that completes the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Select <code class='w3-codespan'>ShipperName</code> and <code class='w3-codespan'>CategoryName</code></li>" +
        "<li style='margin-top:8px'>Use a <code class='w3-codespan'>CROSS JOIN</code> to combine every row of <code class='w3-codespan'>Shippers</code> with every row of <code class='w3-codespan'>Categories</code></li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The result should show <strong>24 rows</strong> and <strong>2 columns</strong>.</p>",
      starter:
        "-- Write your SQL statement below\n" +
        "\n",
      solution:
        "-- Write your SQL statement below\n" +
        "SELECT ShipperName, CategoryName\n" +
        "FROM Shippers\n" +
        "CROSS JOIN Categories;\n",
      expectedSql: "SELECT ShipperName, CategoryName FROM Shippers CROSS JOIN Categories;",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "selectCols",
          label: "Select <strong>ShipperName</strong> and <strong>CategoryName</strong>",
          pattern: "^[^-#\\n]*\\bselect\\b(?=[\\s\\S]*?\\bshippername\\b)(?=[\\s\\S]*?\\bcategoryname\\b)",
          flags: "im",
          linePattern: "\\b(shippername|categoryname)\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "crossJoin",
          label: "Combine <strong>Shippers</strong> and <strong>Categories</strong> with a <strong>CROSS JOIN</strong>",
          pattern: "^[^-#\\n]*(?=[\\s\\S]*?\\bcross\\s+join\\b)(?=[\\s\\S]*?\\bshippers\\b)(?=[\\s\\S]*?\\bcategories\\b)",
          flags: "im",
          linePattern: "\\bcross\\s+join\\b",
          lineFlags: "i"
        }
      ],
      commonMistakes: [
        { pattern: "^\\s*--.*\\b(select|from|where)\\b", flags: "im", msg: "Your statement looks <strong>commented out</strong>. Remove the <code class='w3-codespan'>--</code> at the start of the line." }
      ]
    }
  ]
};
