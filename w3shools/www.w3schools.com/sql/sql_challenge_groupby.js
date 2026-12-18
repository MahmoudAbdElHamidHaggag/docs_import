window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "groupby",
      intro:
        "Inside the editor, write one SQL statement that completes the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Select <code class='w3-codespan'>Country</code> and the number of customers, <code class='w3-codespan'>COUNT(CustomerID)</code>, named <code class='w3-codespan'>NumberOfCustomers</code></li>" +
        "<li style='margin-top:8px'>Read them from the <code class='w3-codespan'>Customers</code> table</li>" +
        "<li style='margin-top:8px'>Group the rows by <code class='w3-codespan'>Country</code></li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The result should show <strong>21 rows</strong> and <strong>2 columns</strong>.</p>",
      starter:
        "-- Write your SQL statement below\n" +
        "\n",
      solution:
        "-- Write your SQL statement below\n" +
        "SELECT Country, COUNT(CustomerID) AS NumberOfCustomers\n" +
        "FROM Customers\n" +
        "GROUP BY Country;\n",
      expectedSql: "SELECT Country, COUNT(CustomerID) AS NumberOfCustomers FROM Customers GROUP BY Country;",
      strictNames: true,
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "countCustomers",
          label: "Select <strong>COUNT(CustomerID)</strong> <strong>AS NumberOfCustomers</strong>",
          pattern: "^[^-\\n]*(\\bselect\\b[\\s\\S]*?\\bcount\\s*\\([^)]*\\)\\s*(as\\s+)?[\\[\\\"']?numberofcustomers\\b|\\bnumberofcustomers[\\]\\\"']?\\s*=\\s*count\\s*\\()",
          flags: "im",
          linePattern: "\\bcount\\s*\\(",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "fromCustomers",
          label: "Read them <strong>FROM Customers</strong>",
          pattern: "^[^-\\n]*\\bfrom\\s+((\\[?dbo\\]?|\"?dbo\"?)\\.)?[\\[\\\"]?customers[\\]\\\"]?\\b",
          flags: "im",
          linePattern: "\\bfrom\\s+(\\[?dbo\\]?\\.)?\\[?customers\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "groupByCountry",
          label: "<strong>GROUP BY Country</strong>",
          pattern: "^[^-\\n]*\\bgroup\\s+by\\s+((\\w+|\\[\\w+\\]|\"\\w+\")\\.)?[\\[\\\"]?country[\\]\\\"]?\\b",
          flags: "im",
          linePattern: "\\bgroup\\s+by\\b",
          lineFlags: "i"
        }
      ],
      commonMistakes: [
        { pattern: "^\\s*--.*\\b(select|from|where)\\b", flags: "im", msg: "Your statement looks <strong>commented out</strong>. Remove the <code class='w3-codespan'>--</code> at the start of the line." }
      ]
    }
  ]
};
