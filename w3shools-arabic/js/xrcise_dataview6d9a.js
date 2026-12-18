qobjects = [
  {
    question: "Which byte order does a DataView use when you leave out the <code class='w3-codespan'>littleEndian</code> argument?<br><code class='codeblock'>view.setUint32(0, 1000);</code>",
    options: [
      "Little-endian",
      "It depends on the computer",
      "Big-endian"
    ],
    correct: 2
  },
  {
    fillintheblanks: "exercise_js_dataview1.htm"
  },
  {
    question: "What is <code class='w3-codespan'>view.byteOffset</code>?<br><code class='codeblock'>const buffer = new ArrayBuffer(16);<br>const view = new DataView(buffer, 4, 8);</code>",
    options: [
      "<code>0</code>",
      "<code>4</code>",
      "<code>8</code>",
      "<code>16</code>"
    ],
    correct: 1
  }
]
