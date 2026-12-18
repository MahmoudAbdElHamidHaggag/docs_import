qobjects = [
  {
    draganddroptext: "<code>CREATE TABLE Players (<br>&nbsp;&nbsp;Name TEXT,<br>&nbsp;&nbsp;TeamID INTEGER ___ ___(TeamID)<br>);</code>",
    draganddropquestion: "Drag and drop the correct parts to make TeamID refer to the TeamID column in the Teams table:",
    options: [
      "<code>LINK</code>",
      "<code>Teams</code>",
      "<code>Players</code>",
      "<code>FOREIGN</code>",
      "<code>REFERENCES</code>",
      "<code>KEY</code>"
    ],
    correct: [4, 1]
  },
  {
    question: "Does SQLite check foreign keys by default?",
    options: [
      "Yes",
      "No, you must turn it on with PRAGMA foreign_keys = ON",
      "Only in STRICT tables"
    ],
    correct: 1
  },
  {
    fillintheblanks: "exercise_foreignkey1.htm"
  }
]
