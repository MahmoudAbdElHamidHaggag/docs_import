window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "all",
      intro:
        "Inside the editor, write one SQL statement that completes the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Select <code class='w3-codespan'>ProductName</code> and <code class='w3-codespan'>Price</code> from the <code class='w3-codespan'>Products</code> table</li>" +
        "<li style='margin-top:8px'>Keep products where <code class='w3-codespan'>Price</code> is larger than <code class='w3-codespan'>ALL</code> values returned by a subquery</li>" +
        "<li style='margin-top:8px'>The subquery selects the <code class='w3-codespan'>Price</code> of all products in <code class='w3-codespan'>CategoryID</code> 4</li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The result should show <strong>5 rows</strong> and <strong>2 columns</strong>.</p>",
      starter:
        "-- Write your SQL statement below\n" +
        "\n",
      solution:
        "-- Write your SQL statement below\n" +
        "SELECT ProductName, Price\n" +
        "FROM Products\n" +
        "WHERE Price > ALL (\n" +
        "  SELECT Price\n" +
        "  FROM Products\n" +
        "  WHERE CategoryID = 4\n" +
        ");\n",
      expectedSql: "SELECT ProductName, Price FROM Products WHERE Price > ALL (SELECT Price FROM Products WHERE CategoryID = 4);",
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
          id: "priceAll",
          label: "Filter with <strong>WHERE Price &gt; ALL (</strong>subquery<strong>)</strong>",
          pattern: "^[^-\\n]*\\bwhere\\b[\\s\\S]*?\\b[\\[\\\"]?price[\\]\\\"]?\\s*>\\s*all\\s*\\(",
          flags: "im",
          linePattern: "\\ball\\s*\\(",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "subqueryCategory",
          label: "Subquery: the prices <strong>WHERE CategoryID = 4</strong>",
          pattern: "^[^-\\n]*\\ball\\s*\\([\\s\\S]*?\\bselect\\s+(all\\s+)?(\\w+\\.)?[\\[\\\"]?price[\\]\\\"]?\\b[\\s\\S]*?(\\b(\\w+\\.)?[\\[\\\"]?categoryid[\\]\\\"]?\\s*(=|in\\s*\\()\\s*\\(?\\s*(n)?'?4\\b|\\b4'?\\s*=\\s*(\\w+\\.)?[\\[\\\"]?categoryid[\\]\\\"]?|\\b(\\w+\\.)?[\\[\\\"]?categoryid[\\]\\\"]?\\s*between\\s+'?4'?\\s+and\\s+'?4\\b)",
          flags: "im",
          linePattern: "\\bcategoryid\\b",
          lineFlags: "i"
        }
      ],
      commonMistakes: [
        { pattern: "^\\s*--.*\\b(select|from|where)\\b", flags: "im", msg: "Your statement looks <strong>commented out</strong>. Remove the <code class='w3-codespan'>--</code> at the start of the line." }
      ]
    }
  ]
};
