window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "join_full",
      intro:
        "Inside the editor, write one SQL statement that completes the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Select <code class='w3-codespan'>CustomerName</code> and <code class='w3-codespan'>SupplierName</code></li>" +
        "<li style='margin-top:8px'>Use a <code class='w3-codespan'>FULL OUTER JOIN</code> to join <code class='w3-codespan'>Customers</code> with <code class='w3-codespan'>Suppliers</code></li>" +
        "<li style='margin-top:8px'>Match the rows where the <code class='w3-codespan'>City</code> columns are equal</li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The result should show <strong>116 rows</strong> and <strong>2 columns</strong>.</p>",
      starter:
        "-- Write your SQL statement below\n" +
        "\n",
      solution:
        "-- Write your SQL statement below\n" +
        "SELECT CustomerName, SupplierName\n" +
        "FROM Customers\n" +
        "FULL OUTER JOIN Suppliers ON Customers.City = Suppliers.City;\n",
      expectedSql: "SELECT CustomerName, SupplierName FROM Customers FULL OUTER JOIN Suppliers ON Customers.City = Suppliers.City;",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "selectCols",
          label: "Select <strong>CustomerName</strong> and <strong>SupplierName</strong>",
          pattern: "^[^-\\n]*\\bselect\\b(?=[\\s\\S]*?\\bcustomername\\b)(?=[\\s\\S]*?\\bsuppliername\\b)",
          flags: "im",
          linePattern: "\\b(customername|suppliername)\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "fullJoin",
          label: "Join the tables with a <strong>FULL OUTER JOIN</strong>",
          pattern: "^[^-\\n]*\\b((\\[?dbo\\]?\\.)?\\[?customers\\]?\\b|(\\[?dbo\\]?\\.)?\\[?suppliers\\]?\\b)[\\s\\S]*?\\bfull\\s+(outer\\s+)?join\\b",
          flags: "im",
          linePattern: "\\bfull\\s+(outer\\s+)?join\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "onCity",
          label: "Match on <strong>City</strong> with <strong>ON</strong>",
          pattern: "^[^-\\n]*\\bon\\b[\\s\\S]*?\\bcity\\b[\\s\\S]*?=[\\s\\S]*?\\bcity\\b",
          flags: "im",
          linePattern: "\\bon\\b[\\s\\S]*?\\bcity\\b",
          lineFlags: "i"
        }
      ],
      commonMistakes: [
        { pattern: "^\\s*--.*\\b(select|from|where)\\b", flags: "im", msg: "Your statement looks <strong>commented out</strong>. Remove the <code class='w3-codespan'>--</code> at the start of the line." }
      ]
    }
  ]
};
