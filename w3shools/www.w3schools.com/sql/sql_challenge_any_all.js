window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "any_all",
      intro:
        "Inside the editor, write one SQL statement that completes the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Select <code class='w3-codespan'>ProductName</code> from the <code class='w3-codespan'>Products</code> table</li>" +
        "<li style='margin-top:8px'>Keep products where <code class='w3-codespan'>ProductID</code> is equal to <code class='w3-codespan'>ANY</code> value returned by a subquery</li>" +
        "<li style='margin-top:8px'>The subquery selects <code class='w3-codespan'>ProductID</code> from <code class='w3-codespan'>OrderDetails</code> where <code class='w3-codespan'>Quantity</code> is larger than 70</li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The result should show <strong>9 rows</strong> and <strong>1 column</strong>.</p>",
      starter:
        "-- Write your SQL statement below\n" +
        "\n",
      solution:
        "-- Write your SQL statement below\n" +
        "SELECT ProductName\n" +
        "FROM Products\n" +
        "WHERE ProductID = ANY (\n" +
        "  SELECT ProductID\n" +
        "  FROM OrderDetails\n" +
        "  WHERE Quantity > 70\n" +
        ");\n",
      expectedSql: "SELECT ProductName FROM Products WHERE ProductID = ANY (SELECT ProductID FROM OrderDetails WHERE Quantity > 70);",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "selectProducts",
          label: "Select <strong>ProductName</strong> <strong>FROM Products</strong>",
          pattern: "^[^-\\n]*\\bselect\\b[\\s\\S]*?\\bproductname\\b[\\s\\S]*?\\bfrom\\s+((\\[?dbo\\]?|\"?dbo\"?)\\.)?[\\[\\\"]?products[\\]\\\"]?\\b",
          flags: "im",
          linePattern: "\\b(productname|from\\s+(\\[?dbo\\]?\\.)?\\[?products)\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "equalsAny",
          label: "Filter with <strong>WHERE ProductID = ANY (</strong>subquery<strong>)</strong>",
          pattern: "^[^-\\n]*\\bwhere\\b[\\s\\S]*?\\b[\\[\\\"]?productid[\\]\\\"]?\\s*=\\s*(any|some)\\s*\\(",
          flags: "im",
          linePattern: "\\b(any|some)\\s*\\(",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "subqueryOrderDetails",
          label: "Subquery: <strong>FROM OrderDetails</strong> <strong>WHERE Quantity &gt; 70</strong>",
          pattern: "^[^-\\n]*\\b(any|some)\\s*\\([\\s\\S]*?\\bfrom\\s+((\\[?dbo\\]?|\"?dbo\"?)\\.)?[\\[\\\"]?orderdetails[\\]\\\"]?\\b[\\s\\S]*?((\\w+\\.)?[\\[\\\"]?quantity[\\]\\\"]?\\s*(>\\s*'?70\\b|>=\\s*'?71\\b|between\\s+'?71\\b)|\\b70'?\\s*<\\s*(\\w+\\.)?[\\[\\\"]?quantity[\\]\\\"]?|\\b71'?\\s*<=\\s*(\\w+\\.)?[\\[\\\"]?quantity[\\]\\\"]?|\\bnot\\s+(\\w+\\.)?[\\[\\\"]?quantity[\\]\\\"]?\\s*(<=\\s*'?70\\b|<\\s*'?71\\b))",
          flags: "im",
          linePattern: "\\b(from\\s+(\\[?dbo\\]?\\.)?\\[?orderdetails|quantity\\s*>)",
          lineFlags: "i"
        }
      ],
      commonMistakes: [
        { pattern: "^\\s*--.*\\b(select|from|where)\\b", flags: "im", msg: "Your statement looks <strong>commented out</strong>. Remove the <code class='w3-codespan'>--</code> at the start of the line." }
      ]
    }
  ]
};
