window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "case",
      intro:
        "Inside the editor, write one SQL statement that completes the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Select <code class='w3-codespan'>ProductName</code> and <code class='w3-codespan'>Price</code> from the <code class='w3-codespan'>Products</code> table</li>" +
        "<li style='margin-top:8px'>Add a <code class='w3-codespan'>CASE</code> expression that gives <code class='w3-codespan'>'Cheap'</code> when <code class='w3-codespan'>Price</code> is below 20 and <code class='w3-codespan'>'Expensive'</code> otherwise</li>" +
        "<li style='margin-top:8px'>Name the <code class='w3-codespan'>CASE</code> column <code class='w3-codespan'>PriceLevel</code></li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The result should show <strong>77 rows</strong> and <strong>3 columns</strong>.</p>",
      starter:
        "-- Write your SQL statement below\n" +
        "\n",
      solution:
        "-- Write your SQL statement below\n" +
        "SELECT ProductName, Price,\n" +
        "CASE\n" +
        "  WHEN Price < 20 THEN 'Cheap'\n" +
        "  ELSE 'Expensive'\n" +
        "END AS PriceLevel\n" +
        "FROM Products;\n",
      expectedSql: "SELECT ProductName, Price, CASE WHEN Price < 20 THEN 'Cheap' ELSE 'Expensive' END AS PriceLevel FROM Products;",
      strictNames: true,
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "selectProducts",
          label: "Select <strong>ProductName</strong> and <strong>Price</strong> <strong>FROM Products</strong>",
          pattern: "^[^-\\n]*\\bselect\\b[\\s\\S]*?\\bproductname\\b[\\s\\S]*?\\bfrom\\s+((\\[?dbo\\]?|\"?dbo\"?)\\.)?[\\[\\\"]?products[\\]\\\"]?\\b",
          flags: "im",
          linePattern: "\\b(productname|from\\s+(\\[?dbo\\]?\\.)?\\[?products)\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "caseExpr",
          label: "Add a <strong>CASE WHEN ... THEN ... END</strong> expression",
          pattern: "^[^-\\n]*\\bcase\\b[\\s\\S]*?\\bwhen\\b[\\s\\S]*?\\bthen\\b[\\s\\S]*?\\bend\\b",
          flags: "im",
          linePattern: "\\b(case|when|then|else|end)\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "aliasPriceLevel",
          label: "Name it <strong>PriceLevel</strong>",
          pattern: "^[^-\\n]*(\\bend\\s*(as\\s+)?[\\[\\\"']?pricelevel\\b|\\bpricelevel[\\]\\\"']?\\s*=\\s*case\\b)",
          flags: "im",
          linePattern: "\\bpricelevel\\b",
          lineFlags: "i"
        }
      ],
      commonMistakes: [
        { pattern: "^\\s*--.*\\b(select|from|where)\\b", flags: "im", msg: "Your statement looks <strong>commented out</strong>. Remove the <code class='w3-codespan'>--</code> at the start of the line." }
      ]
    }
  ]
};
