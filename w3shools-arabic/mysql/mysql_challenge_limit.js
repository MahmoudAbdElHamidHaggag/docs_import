window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "limit",
      intro:
        "Inside the editor, write one SQL statement that completes the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Select the <code class='w3-codespan'>ProductName</code> and <code class='w3-codespan'>Price</code> columns</li>" +
        "<li style='margin-top:8px'>Read them from the <code class='w3-codespan'>Products</code> table</li>" +
        "<li style='margin-top:8px'>Show the most expensive products: sort by <code class='w3-codespan'>Price</code> from high to low, then by <code class='w3-codespan'>ProductID</code>, and return only the first 5 rows</li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The result should show <strong>5 rows</strong> and <strong>2 columns</strong>.</p>",
      starter:
        "-- Write your SQL statement below\n" +
        "\n",
      solution:
        "-- Write your SQL statement below\n" +
        "SELECT ProductName, Price\n" +
        "FROM Products\n" +
        "ORDER BY Price DESC, ProductID\n" +
        "LIMIT 5;\n",
      expectedSql: "SELECT ProductName, Price FROM Products ORDER BY Price DESC, ProductID LIMIT 5;",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "selectCols",
          label: "Select <strong>ProductName</strong> and <strong>Price</strong>",
          pattern: "^[^-#\\n]*\\bselect\\s+[\\s\\S]*?\\b(\\x60?productname\\x60?\\b[\\s\\S]*?\\b\\x60?price\\x60?|\\x60?price\\x60?\\b[\\s\\S]*?\\b\\x60?productname\\x60?)\\b",
          flags: "im",
          linePattern: "\\bselect\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "fromTable",
          label: "Read it <strong>FROM Products</strong>",
          pattern: "^[^-#\\n]*\\bfrom\\s+\\x60?products\\b",
          flags: "im",
          linePattern: "\\bfrom\\s+\\x60?products\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "orderLimit",
          label: "Sort with <strong>ORDER BY Price DESC</strong> and use <strong>LIMIT 5</strong>",
          pattern: "^[^-#\\n]*\\border\\s+by\\s+((\\w+\\.)?\\x60?price\\x60?|2)\\s+desc\\b[\\s\\S]*?\\blimit\\s+(5\\b|0\\s*,\\s*5\\b)",
          flags: "im",
          linePattern: "\\b(order\\s+by|limit)\\b",
          lineFlags: "i"
        }
      ],
      commonMistakes: [
        { pattern: "^\\s*--.*\\b(select|from|where)\\b", flags: "im", msg: "Your statement looks <strong>commented out</strong>. Remove the <code class='w3-codespan'>--</code> at the start of the line." }
      ]
    }
  ]
};
