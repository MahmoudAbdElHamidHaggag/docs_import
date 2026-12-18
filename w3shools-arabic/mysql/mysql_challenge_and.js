window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "and",
      intro:
        "Inside the editor, write one SQL statement that completes the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Select <code class='w3-codespan'>ProductName</code> and <code class='w3-codespan'>Price</code> from the <code class='w3-codespan'>Products</code> table</li>" +
        "<li style='margin-top:8px'>Keep only products where <code class='w3-codespan'>CategoryID</code> is <code class='w3-codespan'>1</code> <em>and</em> <code class='w3-codespan'>Price</code> is less than <code class='w3-codespan'>20</code></li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The result should show <strong>10 rows</strong> and <strong>2 columns</strong>.</p>",
      starter:
        "-- Write your SQL statement below\n" +
        "\n",
      solution:
        "-- Write your SQL statement below\n" +
        "SELECT ProductName, Price\n" +
        "FROM Products\n" +
        "WHERE CategoryID = 1\n" +
        "  AND Price < 20;\n",
      expectedSql: "SELECT ProductName, Price FROM Products WHERE CategoryID = 1 AND Price < 20;",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "selectFrom",
          label: "Select <strong>ProductName</strong> and <strong>Price</strong> <strong>FROM Products</strong>",
          pattern: "^[^-#\\n]*\\bselect\\b[\\s\\S]*?\\b(productname\\b[\\s\\S]*?\\bprice|price\\b[\\s\\S]*?\\bproductname)\\b[\\s\\S]*?\\bfrom\\s+([`]?\\w+[`]?\\.)?[`]?products[`]?\\b",
          flags: "im",
          linePattern: "\\b(productname|from)\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "whereAnd",
          label: "Combine <strong>CategoryID = 1</strong> <strong>AND</strong> <strong>Price &lt; 20</strong>",
          pattern: "^[^-#\\n]*\\bwhere\\b(?=[\\s\\S]*\\bcategoryid\\b)(?=[\\s\\S]*\\bprice\\b)(?=[\\s\\S]*\\b(20|19\\.9+)\\b)(?=[\\s\\S]*\\b1\\b)[\\s\\S]*(\\band\\b|&&)",
          flags: "im",
          linePattern: "\\b(where|and)\\b",
          lineFlags: "i"
        }
      ],
      commonMistakes: [
        { pattern: "^\\s*--.*\\b(select|from|where)\\b", flags: "im", msg: "Your statement looks <strong>commented out</strong>. Remove the <code class='w3-codespan'>--</code> at the start of the line." }
      ]
    }
  ]
};
