window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "join_inner",
      intro:
        "Inside the editor, write one SQL statement that completes the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Select <code class='w3-codespan'>ProductName</code> from <code class='w3-codespan'>Products</code> and <code class='w3-codespan'>SupplierName</code> from <code class='w3-codespan'>Suppliers</code></li>" +
        "<li style='margin-top:8px'>Combine the tables with <code class='w3-codespan'>INNER JOIN</code></li>" +
        "<li style='margin-top:8px'>Match the rows on the <code class='w3-codespan'>SupplierID</code> column</li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The result should show <strong>77 rows</strong> and <strong>2 columns</strong>.</p>",
      starter:
        "-- Write your SQL statement below\n" +
        "\n",
      solution:
        "-- Write your SQL statement below\n" +
        "SELECT Products.ProductName, Suppliers.SupplierName\n" +
        "FROM Products\n" +
        "INNER JOIN Suppliers\n" +
        "ON Products.SupplierID = Suppliers.SupplierID;\n",
      expectedSql: "SELECT Products.ProductName, Suppliers.SupplierName FROM Products INNER JOIN Suppliers ON Products.SupplierID = Suppliers.SupplierID;",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "selectCols",
          label: "Select <strong>ProductName</strong> and <strong>SupplierName</strong>",
          pattern: "^[^-#\\n]*\\bselect\\b[\\s\\S]*?\\b(productname\\b[\\s\\S]*?\\bsuppliername|suppliername\\b[\\s\\S]*?\\bproductname)\\b",
          flags: "im",
          linePattern: "\\b(productname|suppliername)\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "innerJoin",
          label: "Combine Products and Suppliers with <strong>INNER JOIN</strong>",
          pattern: "^[^-#\\n]*\\bfrom\\b[\\s\\S]*?\\b(products|suppliers)\\b[\\s\\S]*?\\binner\\s+join\\b[\\s\\S]*?\\b(products|suppliers)\\b",
          flags: "im",
          linePattern: "\\b(inner\\s+join|from)\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "onKey",
          label: "Match with <strong>ON</strong> the <strong>SupplierID</strong> columns",
          pattern: "^[^-#\\n]*(\\bon\\b[\\s\\S]*?\\bsupplierid\\b[\\s\\S]*?=[\\s\\S]*?\\bsupplierid\\b|\\busing\\s*\\(\\s*[`\"]?supplierid\\b)",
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
