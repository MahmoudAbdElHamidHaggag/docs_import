window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "join",
      intro:
        "Inside the editor, write one SQL statement that completes the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Select <code class='w3-codespan'>ProductName</code> from <code class='w3-codespan'>Products</code> and <code class='w3-codespan'>CategoryName</code> from <code class='w3-codespan'>Categories</code></li>" +
        "<li style='margin-top:8px'>Join the two tables with <code class='w3-codespan'>JOIN</code></li>" +
        "<li style='margin-top:8px'>Match the rows on the <code class='w3-codespan'>CategoryID</code> column</li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The result should show <strong>77 rows</strong> and <strong>2 columns</strong>.</p>",
      starter:
        "-- Write your SQL statement below\n" +
        "\n",
      solution:
        "-- Write your SQL statement below\n" +
        "SELECT Products.ProductName, Categories.CategoryName\n" +
        "FROM Products\n" +
        "INNER JOIN Categories\n" +
        "ON Products.CategoryID = Categories.CategoryID;\n",
      expectedSql: "SELECT Products.ProductName, Categories.CategoryName FROM Products INNER JOIN Categories ON Products.CategoryID = Categories.CategoryID;",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "selectCols",
          label: "Select <strong>ProductName</strong> and <strong>CategoryName</strong>",
          pattern: "^[^-#\\n]*\\bselect\\b[\\s\\S]*?\\b(productname\\b[\\s\\S]*?\\bcategoryname|categoryname\\b[\\s\\S]*?\\bproductname)\\b",
          flags: "im",
          linePattern: "\\b(productname|categoryname)\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "joinTables",
          label: "<strong>JOIN</strong> Products and Categories",
          pattern: "^[^-#\\n]*\\bfrom\\b[\\s\\S]*?\\b(products|categories)\\b[\\s\\S]*?\\bjoin\\b[\\s\\S]*?\\b(products|categories)\\b",
          flags: "im",
          linePattern: "\\b(join|from)\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "onKey",
          label: "Match with <strong>ON</strong> the <strong>CategoryID</strong> columns",
          pattern: "^[^-#\\n]*(\\bon\\b[\\s\\S]*?\\bcategoryid\\b[\\s\\S]*?=[\\s\\S]*?\\bcategoryid\\b|\\busing\\s*\\(\\s*[`\"]?categoryid\\b)",
          flags: "im",
          linePattern: "\\b(on|using)\\b",
          lineFlags: "i"
        }
      ],
      commonMistakes: [
        { pattern: "^\\s*--.*\\b(select|from|where)\\b", flags: "im", msg: "Your statement looks <strong>commented out</strong>. Remove the <code class='w3-codespan'>--</code> at the start of the line." }
      ]
    }
  ]
};
