qobjects = [
  {
    draganddroptext: "<code>INSERT INTO Shippers (ShipperID, Phone)<br>VALUES (1, '(503) 555-0000')<br>ON CONFLICT (ShipperID)<br>DO ___ SET Phone = ___.Phone;</code>",
    draganddropquestion: "Drag and drop the correct parts to update the phone number if the shipper already exists:",
    options: [
      "<code>old</code>",
      "<code>UPDATE</code>",
      "<code>excluded</code>",
      "<code>new</code>",
      "<code>REPLACE</code>",
      "<code>NOTHING</code>"
    ],
    correct: [1, 2]
  },
  {
    question: "In ON CONFLICT DO UPDATE, what is excluded?",
    options: [
      "The record you tried to insert",
      "The record that was deleted",
      "A table with errors"
    ],
    correct: 0
  },
  {
    fillintheblanks: "exercise_upsert1.htm"
  }
]
