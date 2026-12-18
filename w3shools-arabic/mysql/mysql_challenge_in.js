window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "in",
      intro:
        "Inside the editor, write one SQL statement that completes the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Select only the <code class='w3-codespan'>CustomerName</code> and <code class='w3-codespan'>Country</code> columns</li>" +
        "<li style='margin-top:8px'>Read them from the <code class='w3-codespan'>Customers</code> table</li>" +
        "<li style='margin-top:8px'>Keep customers from <strong>Germany</strong>, <strong>France</strong> or <strong>UK</strong>, using <code class='w3-codespan'>IN</code></li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The result should show <strong>29 rows</strong> and <strong>2 columns</strong>.</p>",
      starter:
        "-- Write your SQL statement below\n" +
        "\n",
      solution:
        "-- Write your SQL statement below\n" +
        "SELECT CustomerName, Country\n" +
        "FROM Customers\n" +
        "WHERE Country IN ('Germany', 'France', 'UK');\n",
      expectedSql: "SELECT CustomerName, Country FROM Customers WHERE Country IN ('Germany', 'France', 'UK');",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "selectCols",
          label: "Select the <strong>CustomerName</strong> and <strong>Country</strong> columns",
          pattern: "^[^-#\\n]*\\bselect\\b[\\s\\S]*?\\b(customername\\b[\\s\\S]*?\\bcountry|country\\b[\\s\\S]*?\\bcustomername)\\b",
          flags: "im",
          linePattern: "\\b(customername|country)\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "fromCustomers",
          label: "Read them <strong>FROM Customers</strong>",
          pattern: "^[^-#\\n]*\\bfrom\\s+([`\"]?\\w+[`\"]?\\.)?[`\"]?customers\\b",
          flags: "im",
          linePattern: "\\bfrom\\s+([`\"]?\\w+[`\"]?\\.)?[`\"]?customers\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "inList",
          label: "Filter with <strong>Country IN (...)</strong>",
          pattern: "^[^-#\\n]*\\bwhere\\b[\\s\\S]*?\\bcountry[`\"]?\\s+in\\s*\\(",
          flags: "im",
          linePattern: "\\bin\\s*\\(",
          lineFlags: "i"
        }
      ],
      commonMistakes: [
        { pattern: "^\\s*--.*\\b(select|from|where)\\b", flags: "im", msg: "Your statement looks <strong>commented out</strong>. Remove the <code class='w3-codespan'>--</code> at the start of the line." }
      ]
    }
  ]
};
