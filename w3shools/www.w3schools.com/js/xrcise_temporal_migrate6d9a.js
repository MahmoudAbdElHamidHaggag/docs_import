qobjects = [
  {
    draganddroptext: "<code>const date = Temporal.Now.plainDateISO();<br><br>let year = date.___;<br>let month = date.___;<br>let day = date.___;</code>",
    draganddropquestion: "Replace the Date methods getFullYear(), getMonth() and getDate() with Temporal properties.",
    options: [
      "<code>getMonth()</code>",
      "<code>day</code>",
      "<code>getFullYear()</code>",
      "<code>month</code>",
      "<code>getDate()</code>",
      "<code>year</code>",
      "<code>days</code>"
    ],
    correct: [5, 3, 1]
  },
  {
    question: "Which Temporal code replaces <code class='w3-codespan'>Date.now()</code>, a timestamp in milliseconds?",
    options: [
      "<code>Temporal.Now.plainDateISO()</code>",
      "<code>Temporal.Now.instant().epochMilliseconds</code>",
      "<code>Temporal.Now.timeZoneId()</code>",
      "<code>Temporal.Now.instant().epochNanoseconds</code>"
    ],
    correct: 1
  },
  {
    question: "With Date, <code class='w3-codespan'>d.setDate(d.getDate() + 7)</code> adds 7 days and changes <code class='w3-codespan'>d</code>. Which Temporal code adds 7 days and returns a new date instead?",
    options: [
      "<code>date.add({ days: 7 })</code>",
      "<code>date.setDate(7)</code>",
      "<code>date.with({ days: 7 })</code>",
      "<code>date.days += 7</code>"
    ],
    correct: 0
  },
  {
    fillintheblanks: "exercise_js_temporal_migrate1.htm"
  },
  {
    question: "Which Temporal type gives clear time zone handling, replacing <code class='w3-codespan'>Date</code>'s mix of local time and UTC?",
    options: [
      "<code>Temporal.PlainDate</code>",
      "<code>Temporal.ZonedDateTime</code>",
      "<code>Temporal.Duration</code>",
      "<code>Temporal.PlainTime</code>"
    ],
    correct: 1
  }
]
