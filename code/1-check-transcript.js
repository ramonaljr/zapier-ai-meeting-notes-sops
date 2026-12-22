// Counts the words so an empty or very short file never reaches the AI.
// Change the time zone below to match the client's own.
const TIME_ZONE = "Asia/Manila";

export default async function main({ inputData }) {
  const text = String(inputData.text || "").trim();
  const words = text ? text.split(/\s+/).length : 0;
  const ok = words >= 40;
  const now = new Date();
  const day = now.toLocaleDateString("en-GB", { timeZone: TIME_ZONE, day: "numeric", month: "short", year: "numeric" });
  const time = now.toLocaleTimeString("en-US", { timeZone: TIME_ZONE, hour: "numeric", minute: "2-digit" }).replace(/\s/g, " ");
  return {
    transcript: text,
    word_count: words,
    enough: ok ? "yes" : "no",
    status: ok ? "Waiting for approval" : "Too short",
    note: ok ? "" : "Only " + words + " words were found, so no notes were written.",
    date_added: day + " " + time,
  };
}
