// Turns the approved text into a tidy Google Doc.
export default async function main({ inputData }) {
  const get = (k) => String(inputData[k] || "").replace(/\r/g, "").trim();
  const html = (x) => x.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const lines = (k) => get(k).split("\n").map((x) => x.trim()).filter((x) => x && x.toLowerCase() !== "none");
  const clean = (x) => x.replace(/^([-*•]|\d+[.)])\s*/, "");
  const list = (items, tag) => items.length ? "<" + tag + ">" + items.map((x) => "<li>" + html(clean(x)) + "</li>").join("") + "</" + tag + ">" : "<p>None</p>";

  const title = get("title") || "Step-by-step guide";
  const steps = lines("steps");
  const questions = lines("questions");
  const doc = "<h1>" + html(title) + "</h1>"
    + "<h2>Purpose</h2><p>" + html(get("purpose") || "Not set") + "</p>"
    + "<h2>Who does it</h2><p>" + html(get("who") || "Not set") + "</p>"
    + "<h2>What you need</h2>" + list(lines("needs"), "ul")
    + "<h2>Steps</h2>" + list(steps, "ol")
    + "<h2>Final check</h2><p>" + html(get("final") || "Not set") + "</p>"
    + "<h2>Questions to answer</h2>" + list(questions, "ul");
  return {
    doc_title: title + " - Step-by-step guide",
    doc_html: doc,
    step_count: steps.length,
    slack_questions: questions.length ? questions.map((x) => "• " + html(clean(x))).join("\n") : "None",
  };
}
