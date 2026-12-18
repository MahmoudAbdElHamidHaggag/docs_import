window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "wildcards",
      intro:
        "Inside the editor, write one SQL statement that completes the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Select only the <code class='w3-codespan'>CustomerName</code> and <code class='w3-codespan'>City</code> columns</li>" +
        "<li style='margin-top:8px'>Read them from the <code class='w3-codespan'>Customers</code> table</li>" +
        "<li style='margin-top:8px'>Keep customers whose <code class='w3-codespan'>City</code> starts with <strong>b</strong>, <strong>s</strong> or <strong>p</strong>, using a <code class='w3-codespan'>[charlist]</code> wildcard</li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The result should show <strong>29 rows</strong> and <strong>2 columns</strong>.</p>",
      starter:
        "-- Write your SQL statement below\n" +
        "\n",
      solution:
        "-- Write your SQL statement below\n" +
        "SELECT CustomerName, City\n" +
        "FROM Customers\n" +
        "WHERE City LIKE '[bsp]%';\n",
      expectedSql: "SELECT CustomerName, City FROM Customers WHERE City LIKE '[bsp]%';",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "selectCols",
          label: "Select the <strong>CustomerName</strong> and <strong>City</strong> columns",
          pattern: "^[^-\\n]*\\bselect\\b[\\s\\S]*?\\b(customername\\b[\\s\\S]*?\\bcity|city\\b[\\s\\S]*?\\bcustomername)\\b",
          flags: "im",
          linePattern: "\\b(customername|city)\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "fromCustomers",
          label: "Read them <strong>FROM Customers</strong>",
          pattern: "^[^-\\n]*\\bfrom\\s+([\\[\"]?dbo[\\]\"]?\\.)?[\\[\"]?customers\\b",
          flags: "im",
          linePattern: "\\bfrom\\s+(\\[?dbo\\]?\\.)?\\[?customers\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "charlist",
          label: "Filter with <strong>LIKE</strong> and a <strong>[charlist]</strong> pattern",
          pattern: "^[^-\\n]*\\bwhere\\b[\\s\\S]*?\\bcity[\\]\"]?\\s+like\\s+(n)?'\\[[^\\]]+\\]",
          flags: "im",
          linePattern: "\\blike\\b",
          lineFlags: "i"
        }
      ],
      commonMistakes: [
        { pattern: "^\\s*--.*\\b(select|from|where)\\b", flags: "im", msg: "Your statement looks <strong>commented out</strong>. Remove the <code class='w3-codespan'>--</code> at the start of the line." }
      ]
    }
  ]
};
