window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "top",
      intro:
        "Inside the editor, write one SQL statement that completes the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Select only the first 5 rows, showing the <code class='w3-codespan'>ProductName</code> and <code class='w3-codespan'>Price</code> columns</li>" +
        "<li style='margin-top:8px'>Read them from the <code class='w3-codespan'>Products</code> table</li>" +
        "<li style='margin-top:8px'>Show the most expensive products: sort by <code class='w3-codespan'>Price</code> from high to low, then by <code class='w3-codespan'>ProductID</code></li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The result should show <strong>5 rows</strong> and <strong>2 columns</strong>.</p>",
      starter:
        "-- Write your SQL statement below\n" +
        "\n",
      solution:
        "-- Write your SQL statement below\n" +
        "SELECT TOP 5 ProductName, Price\n" +
        "FROM Products\n" +
        "ORDER BY Price DESC, ProductID;\n",
      expectedSql: "SELECT TOP 5 ProductName, Price FROM Products ORDER BY Price DESC, ProductID;",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "selectTop",
          label: "Select <strong>TOP 5</strong> of <strong>ProductName</strong> and <strong>Price</strong>",
          pattern: "^[^-\\n]*\\bselect\\s+top\\s*\\(?\\s*5\\s*\\)?\\s+[\\s\\S]*?\\b(productname\\b[\\s\\S]*?\\bprice|price\\b[\\s\\S]*?\\bproductname)\\b",
          flags: "im",
          linePattern: "\\bselect\\s+top\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "fromProducts",
          label: "Read them <strong>FROM Products</strong>",
          pattern: "^[^-\\n]*\\bfrom\\s+([\\[\"]?dbo[\\]\"]?\\.)?[\\[\"]?products\\b",
          flags: "im",
          linePattern: "\\bfrom\\s+([\\[\"]?dbo[\\]\"]?\\.)?[\\[\"]?products\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "orderBy",
          label: "Sort with <strong>ORDER BY Price DESC</strong>",
          pattern: "^[^-\\n]*\\border\\s+by\\s+((\\w+\\.)?[\\[\"]?price[\\]\"]?|2)\\s+desc\\b",
          flags: "im",
          linePattern: "\\border\\s+by\\b",
          lineFlags: "i"
        }
      ],
      commonMistakes: [
        { pattern: "^\\s*--.*\\b(select|from|where)\\b", flags: "im", msg: "Your statement looks <strong>commented out</strong>. Remove the <code class='w3-codespan'>--</code> at the start of the line." }
      ]
    }
  ]
};
