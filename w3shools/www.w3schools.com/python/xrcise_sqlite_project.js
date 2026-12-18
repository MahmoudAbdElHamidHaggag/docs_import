qobjects = [
  {
    question: "Why does the to-do list use a file, todo.db, and not <code>\":memory:\"</code>?",
    options: [
      "Because a file is faster",
      "So the tasks are still there the next time the program runs",
      "Because <code>\":memory:\"</code> cannot store text"
    ],
    correct: 1
  },
  {
    fillintheblanks: "exercise_sqlite_project1.htm"
  },
  {
    draganddroptext: "<code>cur.execute(<br>&nbsp;&nbsp;\"___ FROM tasks WHERE id = ?\",<br>&nbsp;&nbsp;(task_id___)<br>)<br>con.___()</code>",
    draganddropquestion: "Drag and drop the correct parts to delete the task with the id in task_id, and save the change:",
    options: [
      "<code>DROP</code>",
      "<code>commit</code>",
      "<code>;</code>",
      "<code>DELETE</code>",
      "<code>save</code>",
      "<code>,</code>",
      "<code>REMOVE</code>"
    ],
    correct: [3, 5, 1]
  }
]
