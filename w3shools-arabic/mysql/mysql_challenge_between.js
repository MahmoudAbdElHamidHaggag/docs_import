window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "between",
      intro:
        "Inside the editor, write one SQL statement that completes the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Select only the <code class='w3-codespan'>OrderID</code> and <code class='w3-codespan'>OrderDate</code> columns</li>" +
        "<li style='margin-top:8px'>Read them from the <code class='w3-codespan'>Orders</code> table</li>" +
        "<li style='margin-top:8px'>Keep orders placed from <strong>1996-07-01</strong> to <strong>1996-07-31</strong>, using <code class='w3-codespan'>BETWEEN</code></li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The result should show <strong>22 rows</strong> and <strong>2 columns</strong>.</p>",
      starter:
        "-- Write your SQL statement below\n" +
        "\n",
      solution:
        "-- Write your SQL statement below\n" +
        "SELECT OrderID, OrderDate\n" +
        "FROM Orders\n" +
        "WHERE OrderDate BETWEEN '1996-07-01' AND '1996-07-31';\n",
      expectedSql: "SELECT OrderID, OrderDate FROM Orders WHERE OrderDate BETWEEN '1996-07-01' AND '1996-07-31';",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "selectCols",
          label: "Select the <strong>OrderID</strong> and <strong>OrderDate</strong> columns",
          pattern: "^[^-#\\n]*\\bselect\\b[\\s\\S]*?\\b(orderid\\b[\\s\\S]*?\\borderdate|orderdate\\b[\\s\\S]*?\\borderid)\\b",
          flags: "im",
          linePattern: "\\b(orderid|orderdate)\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "fromOrders",
          label: "Read them <strong>FROM Orders</strong>",
          pattern: "^[^-#\\n]*\\bfrom\\s+([`\"]?\\w+[`\"]?\\.)?[`\"]?orders\\b",
          flags: "im",
          linePattern: "\\bfrom\\s+([`\"]?\\w+[`\"]?\\.)?[`\"]?orders\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "between",
          label: "Filter with <strong>OrderDate BETWEEN</strong> two dates",
          pattern: "^[^-#\\n]*\\bwhere\\b(?=[\\s\\S]*?\\borderdate[`\"]?\\s+between\\b)(?=[\\s\\S]*?1996[-/]?07[-/]?01)(?=[\\s\\S]*?1996[-/]?07[-/]?31)",
          flags: "im",
          linePattern: "\\bbetween\\b",
          lineFlags: "i"
        }
      ],
      commonMistakes: [
        { pattern: "^\\s*--.*\\b(select|from|where)\\b", flags: "im", msg: "Your statement looks <strong>commented out</strong>. Remove the <code class='w3-codespan'>--</code> at the start of the line." }
      ]
    }
  ]
};
