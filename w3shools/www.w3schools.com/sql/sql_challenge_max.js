window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "max",
      intro:
        "Inside the editor, write one SQL statement that completes the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Use <code class='w3-codespan'>MAX()</code> to find the largest <code class='w3-codespan'>Price</code> and name the result <code class='w3-codespan'>HighestPrice</code></li>" +
        "<li style='margin-top:8px'>Read it from the <code class='w3-codespan'>Products</code> table</li>" +
        "<li style='margin-top:8px'>Only include rows where <code class='w3-codespan'>CategoryID</code> is 2</li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The result should show <strong>1 row</strong> and <strong>1 column</strong>.</p>",
      starter:
        "-- Write your SQL statement below\n" +
        "\n",
      solution:
        "-- Write your SQL statement below\n" +
        "SELECT MAX(price) AS HighestPrice\n" +
        "FROM Products\n" +
        "WHERE CategoryID = 2;\n",
      expectedSql: "SELECT MAX(price) AS HighestPrice FROM Products WHERE CategoryID = 2;",
      strictNames: true,
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "aggregate",
          label: "Use <strong>MAX()</strong> and name the result <strong>HighestPrice</strong>",
          pattern: "^[^-\\n]*\\bselect\\b[\\s\\S]*?\\bmax\\s*\\(\\s*(all\\s+)?(\\w+\\.)?[\\[\"]?price[\\]\"]?\\s*\\)\\s*(as\\s+)?['\"\\[]?HighestPrice\\b",
          flags: "im",
          linePattern: "\\bmax\\s*\\(",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "fromTable",
          label: "Read it <strong>FROM Products</strong>",
          pattern: "^[^-\\n]*\\bfrom\\s+([\\[\"]?dbo[\\]\"]?\\.)?[\\[\"]?products\\b",
          flags: "im",
          linePattern: "\\bfrom\\s+([\\[\"]?dbo[\\]\"]?\\.)?[\\[\"]?products\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "where",
          label: "Filter with <strong>WHERE CategoryID</strong>",
          pattern: "^[^-\\n]*\\bwhere\\b[\\s\\S]*?(\\bCategoryID[\\]\"]?[\\s\\S]*?\\b2\\b|\\b2\\b[\\s\\S]*?\\bCategoryID\\b)",
          flags: "im",
          linePattern: "\\bwhere\\b",
          lineFlags: "i"
        }
      ],
      commonMistakes: [
        { pattern: "^\\s*--.*\\b(select|from|where)\\b", flags: "im", msg: "Your statement looks <strong>commented out</strong>. Remove the <code class='w3-codespan'>--</code> at the start of the line." }
      ]
    }
  ]
};
