async function loadData() {
  const response = await fetch("data.txt");
  const text = await response.text();
  postMessage(text);
}
loadData();
