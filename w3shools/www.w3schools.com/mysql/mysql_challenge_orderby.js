window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "orderby",
      intro:
        "Inside the editor, write one SQL statement that completes the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Select <code class='w3-codespan'>ProductName</code> and <code class='w3-codespan'>Price</code> from the <code class='w3-codespan'>Products</code> table, only where <code class='w3-codespan'>CategoryID</code> is <code class='w3-codespan'>1</code></li>" +
        "<li style='margin-top:8px'>Sort by <code class='w3-codespan'>Price</code> from highest to lowest</li>" +
        "<li style='margin-top:8px'>Break ties with <code class='w3-codespan'>ProductName</code> in alphabetical order</li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The result should show <strong>12 rows</strong> and <strong>2 columns</strong>, the most expensive product first.</p>",
      starter:
        "-- Write your SQL statement below\n" +
        "\n",
      solution:
        "-- Write your SQL statement below\n" +
        "SELECT ProductName, Price\n" +
        "FROM Products\n" +
        "WHERE CategoryID = 1\n" +
        "ORDER BY Price DESC, ProductName ASC;\n",
      expectedSql: "SELECT ProductName, Price FROM Products WHERE CategoryID = 1 ORDER BY Price DESC, ProductName ASC;",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "selectWhere",
          label: "Select <strong>ProductName</strong> and <strong>Price</strong> <strong>FROM Products</strong> <strong>WHERE CategoryID = 1</strong>",
          pattern: "^[^-#\\n]*\\bselect\\b(?=[\\s\\S]*\\bproductname\\b)(?=[\\s\\S]*\\bprice\\b)[\\s\\S]*?\\bfrom\\s+([`]?\\w+[`]?\\.)?[`]?products[`]?\\b(?=[\\s\\S]*\\bwhere\\b[\\s\\S]*\\bcategoryid\\b[\\s\\S]*\\b1\\b|[\\s\\S]*\\bwhere\\b[\\s\\S]*\\b1\\b[\\s\\S]*\\bcategoryid\\b)",
          flags: "im",
          linePattern: "\\b(productname|from|where)\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "orderPrice",
          label: "Sort with <strong>ORDER BY Price DESC</strong>",
          pattern: "^[^-#\\n]*\\border\\s+by\\s+([`]?\\w+[`]?\\.)?[`]?(price|\\d+)[`]?\\s+desc\\b",
          flags: "im",
          linePattern: "\\border\\s+by\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "tieName",
          label: "Break ties with <strong>ProductName</strong>",
          pattern: "^[^-#\\n]*\\border\\s+by\\s+([`]?\\w+[`]?\\.)?[`]?(price|\\d+)[`]?\\s+desc\\s*,\\s*([`]?\\w+[`]?\\.)?[`]?(productname|\\d+)[`]?\\b",
          flags: "im",
          linePattern: "\\bproductname\\b",
          lineFlags: "i"
        }
      ],
      commonMistakes: [
        { pattern: "^\\s*--.*\\b(select|from|where)\\b", flags: "im", msg: "Your statement looks <strong>commented out</strong>. Remove the <code class='w3-codespan'>--</code> at the start of the line." }
      ]
    }
  ]
};
