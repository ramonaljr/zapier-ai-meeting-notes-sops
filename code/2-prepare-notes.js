// Turns the approved text into a document, a Slack message and a list of tasks.
export default async function main({ inputData }) {
  const get = (k) => String(inputData[k] || "").replace(/\r/g, "").trim();
  const lines = (t) => t.split("\n").map((x) => x.trim()).filter((x) => x && x.toLowerCase() !== "none");
  const plain = (x) => x.replace(/^[-*•]\s*/, "");
  const html = (x) => x.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const isDate = (d) => /^\d{4}-\d{2}-\d{2}$/.test(d) && !isNaN(Date.parse(d)) && new Date(d).toISOString().slice(0, 10) === d;
  const list = (items) => items.length ? "<ul>" + items.map((x) => "<li>" + html(x) + "</li>").join("") + "</ul>" : "<p>None</p>";

  const title = get("title") || "Meeting";
  const date = get("date") || "Not set";
  const decisions = lines(get("decisions")).map(plain);
  const questions = lines(get("questions")).map(plain);
  const tasks = lines(get("actions")).map((line) => {
    const [name, owner, due] = plain(line).split("|").map((x) => x.trim());
    return { name: name || "Untitled task", owner: owner || "Not set", due: due || "Not set" };
  });

  const doc = "<h1>" + html(title) + "</h1><p>Meeting date: " + html(date) + "</p>"
    + "<h2>Summary</h2><p>" + html(get("summary")).replace(/\n+/g, "</p><p>") + "</p>"
    + "<h2>Decisions</h2>" + list(decisions)
    + "<h2>Action items</h2>" + list(tasks.map((t) => t.name + " - Owner: " + t.owner + " - Due: " + t.due))
    + "<h2>Open questions</h2>" + list(questions);

  return {
    doc_title: (isDate(date) ? date + " " : "") + title + " - Meeting notes",
    doc_html: doc,
    slack_decisions: decisions.length ? decisions.map((x) => "• " + html(x)).join("\n") : "None",
    slack_tasks: tasks.length ? tasks.map((t) => "• " + html(t.name) + " (Owner: " + html(t.owner) + ", Due: " + html(t.due) + ")").join("\n") : "None",
    task_count: tasks.length,
    has_tasks: tasks.length ? "yes" : "no",
    task_name: tasks.map((t) => t.name),
    task_owner: tasks.map((t) => t.owner),
    task_due_text: tasks.map((t) => t.due),
    task_due: tasks.map((t) => (isDate(t.due) ? t.due : "")),
  };
}
