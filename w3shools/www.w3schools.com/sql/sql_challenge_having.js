window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "having",
      intro:
        "Inside the editor, write one SQL statement that completes the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Select <code class='w3-codespan'>Country</code> and the number of customers, <code class='w3-codespan'>COUNT(CustomerID)</code>, named <code class='w3-codespan'>NumberOfCustomers</code></li>" +
        "<li style='margin-top:8px'>Read them from the <code class='w3-codespan'>Customers</code> table, grouped by <code class='w3-codespan'>Country</code></li>" +
        "<li style='margin-top:8px'>Keep only the countries with more than 3 customers</li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The result should show <strong>8 rows</strong> and <strong>2 columns</strong>.</p>",
      starter:
        "-- Write your SQL statement below\n" +
        "\n",
      solution:
        "-- Write your SQL statement below\n" +
        "SELECT Country, COUNT(CustomerID) AS NumberOfCustomers\n" +
        "FROM Customers\n" +
        "GROUP BY Country\n" +
        "HAVING COUNT(CustomerID) > 3;\n",
      expectedSql: "SELECT Country, COUNT(CustomerID) AS NumberOfCustomers FROM Customers GROUP BY Country HAVING COUNT(CustomerID) > 3;",
      strictNames: true,
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "countCustomers",
          label: "Select <strong>COUNT(CustomerID)</strong> <strong>AS NumberOfCustomers</strong>",
          pattern: "^[^-\\n]*(\\bselect\\b[\\s\\S]*?\\bcount\\s*\\([^)]*\\)\\s*(as\\s+)?[\\[\\\"']?numberofcustomers\\b|\\bnumberofcustomers[\\]\\\"']?\\s*=\\s*count\\s*\\()",
          flags: "im",
          linePattern: "\\bcount\\s*\\([^)]*\\)\\s*(as\\s+)?[\\[\"']?numberofcustomers\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "fromGroup",
          label: "Read <strong>FROM Customers</strong>, <strong>GROUP BY Country</strong>",
          pattern: "^[^-\\n]*\\bfrom\\s+((\\[?dbo\\]?|\"?dbo\"?)\\.)?[\\[\\\"]?customers[\\]\\\"]?\\b[\\s\\S]*?\\bgroup\\s+by\\s+((\\w+|\\[\\w+\\]|\"\\w+\")\\.)?[\\[\\\"]?country[\\]\\\"]?\\b",
          flags: "im",
          linePattern: "\\b(from\\s+(\\[?dbo\\]?\\.)?\\[?customers|group\\s+by)\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "havingCount",
          label: "Filter the groups with <strong>HAVING COUNT(...) &gt; 3</strong>",
          pattern: "^[^-\\n]*\\bhaving\\b[\\s\\S]*?(\\bcount\\s*\\([^)]*\\)\\s*(>\\s*'?3\\b|>=\\s*'?4\\b|between\\s+'?4\\b)|\\b3'?\\s*<\\s*count\\s*\\([^)]*\\)|\\b4'?\\s*<=\\s*count\\s*\\([^)]*\\)|\\bnot\\s+\\bcount\\s*\\([^)]*\\)\\s*(<=\\s*'?3\\b|<\\s*'?4\\b))",
          flags: "im",
          linePattern: "\\bhaving\\b",
          lineFlags: "i"
        }
      ],
      commonMistakes: [
        { pattern: "^\\s*--.*\\b(select|from|where)\\b", flags: "im", msg: "Your statement looks <strong>commented out</strong>. Remove the <code class='w3-codespan'>--</code> at the start of the line." }
      ]
    }
  ]
};
