# AI Meeting Notes & Process Guides

Every call ends with clear notes and tasks in the right place.

> Built for **Pennock Vale**, a fictional sample client. The business, people and data are invented; the three Zaps are complete and have been run with made-up transcripts.

Turns call transcripts into a summary, decisions and tasks with owners and due dates, and turns spoken explanations into step-by-step guides. A person edits and approves each draft before anything reaches Google Docs, ClickUp or Slack.

**Full case study, film and interactive demo:** [ramonvallejera.com/case-study/ai-meeting-notes-sops](https://ramonvallejera.com/case-study/ai-meeting-notes-sops)

![Process map](docs/process-map.svg)

## How it works

1. A transcript lands in a Google Drive folder
2. Skip it if it was used before, or if it is too short
3. AI writes the notes or the guide
4. A person edits and approves the draft
5. Google Doc, Slack summary and one ClickUp task per action
6. If a step fails, Slack gets an alert

Built three Zaps. The first turns a call transcript dropped into a Drive folder into a summary, the decisions, and action items with owners and due dates. The second turns a spoken explanation of a process into a step-by-step guide. In both, a person edits and approves the draft before the Google Doc and ClickUp tasks are created and the summary is posted in Slack. The third sends a Slack alert when a step fails.

## What's in this repo

| File | What it is |
|---|---|
| `zap-steps.md` | Every step of the three Zaps, with its settings: 23 steps for meetings, 20 for process guides and 3 for the failure alert |
| `ai-instructions/` | The instructions to paste into the two AI by Zapier steps |
| `code/` | The four short scripts to paste into the Code by Zapier steps |
| `docs/process-map.svg` | The process map from the case study |

## Set it up

Zapier cannot import a Zap from a file, so this is a guide for building them yourself. You need a paid Zapier plan, because the Zaps use Paths. This one was built on Pro.

1. In Google Drive, make three folders: Meetings, Processes and Finished documents.
2. Make a log sheet with a tab named **Log** and these headings: `Date added`, `File name`, `File ID`, `Type`, `Status`, `Tasks made`, `Finished document`, `Notes`.
3. In ClickUp, make one list for the new tasks. In Slack, pick one channel.
4. Connect Google Drive, Google Docs, Google Sheets, Slack and ClickUp in Zapier. AI, Code, Filter, Paths, Looping and Human in the Loop are built in.
5. Build the three Zaps from [`zap-steps.md`](zap-steps.md). Paste the texts from `ai-instructions/` and `code/` where it says so.
6. In the two scripts that check the file, change `TIME_ZONE` to your own.
7. Turn on all three Zaps and test with made-up files: approve, change then approve, decline, and an almost empty file.

Tools: Zapier, AI by Zapier, Google Drive, Google Docs, Google Sheets, ClickUp, Slack.

## Good to know

- Files must be Google Docs. Open other files as a Google Doc first.
- One meeting uses 10 Zapier tasks plus 1 for each action item. One guide uses 10.
- To change a draft, click Edit, make the change, then click Approve. There is no Save button.
- Do not delete or sort rows in the log while a draft is waiting. The Zap remembers the row number.
- Connections and account IDs are not included.
- Built by Ramon Vallejera Jr., AI Automation Specialist.
