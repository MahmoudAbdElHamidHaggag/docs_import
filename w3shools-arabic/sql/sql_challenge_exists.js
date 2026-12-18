window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "exists",
      intro:
        "Inside the editor, write one SQL statement that completes the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Select <code class='w3-codespan'>SupplierName</code> from the <code class='w3-codespan'>Suppliers</code> table</li>" +
        "<li style='margin-top:8px'>Keep only suppliers that have a product with a <code class='w3-codespan'>Price</code> below 10: use <code class='w3-codespan'>WHERE EXISTS</code> with a subquery on <code class='w3-codespan'>Products</code></li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The result should show <strong>11 rows</strong> and <strong>1 column</strong>.</p>",
      starter:
        "-- Write your SQL statement below\n" +
        "\n",
      solution:
        "-- Write your SQL statement below\n" +
        "SELECT SupplierName\n" +
        "FROM Suppliers\n" +
        "WHERE EXISTS (\n" +
        "  SELECT ProductName\n" +
        "  FROM Products\n" +
        "  WHERE Products.SupplierID = Suppliers.SupplierID AND Price < 10\n" +
        ");\n",
      expectedSql: "SELECT SupplierName FROM Suppliers WHERE EXISTS (SELECT ProductName FROM Products WHERE Products.SupplierID = Suppliers.SupplierID AND Price < 10);",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "selectSuppliers",
          label: "Select <strong>SupplierName</strong> <strong>FROM Suppliers</strong>",
          pattern: "^[^-\\n]*\\bselect\\b[\\s\\S]*?\\bsuppliername\\b[\\s\\S]*?\\bfrom\\s+((\\[?dbo\\]?|\"?dbo\"?)\\.)?[\\[\\\"]?suppliers[\\]\\\"]?\\b",
          flags: "im",
          linePattern: "\\b(suppliername|from\\s+(\\[?dbo\\]?\\.)?\\[?suppliers)\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "whereExists",
          label: "Filter with <strong>WHERE EXISTS (</strong>subquery on <strong>Products</strong><strong>)</strong>",
          pattern: "^[^-\\n]*\\bwhere\\b[\\s\\S]*?\\bexists\\s*\\([\\s\\S]*?\\bfrom\\s+((\\[?dbo\\]?|\"?dbo\"?)\\.)?[\\[\\\"]?products[\\]\\\"]?\\b",
          flags: "im",
          linePattern: "\\bexists\\b",
          lineFlags: "i"
        }
      ],
      commonMistakes: [
        { pattern: "^\\s*--.*\\b(select|from|where)\\b", flags: "im", msg: "Your statement looks <strong>commented out</strong>. Remove the <code class='w3-codespan'>--</code> at the start of the line." }
      ]
    }
  ]
};
