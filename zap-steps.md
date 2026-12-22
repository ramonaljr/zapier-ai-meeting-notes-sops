# The three Zaps, step by step

Zapier cannot import a Zap from a file, so build them in the Zap editor with this list. Words in [square brackets] mean: pick that value from the earlier step.

## Zap 1: Pennock Vale - Meeting Notes to Tasks

| Step | App, action and settings |
|---|---|
| 1. New transcript in the Meetings folder | Google Drive: New File in Folder<br>Folder: Meetings. Include deleted: No. |
| 2. Check if this file was used before | Google Sheets: Lookup Spreadsheet Row<br>Spreadsheet: the log sheet. Tab: Log. Look in the File ID column for [step 1 ID]. If nothing is found: still continue. |
| 3. Only continue if the file is new | Filter<br>Continue if [step 2 was found] is exactly false. |
| 4. Read the transcript | Google Docs: Get Document Content<br>Document: [step 1 ID]. |
| 5. Check there is enough to write up | Code: Run JavaScript<br>Input text = [step 4 Text Content]. Paste `code/1-check-transcript.js`. Set the time zone. |
| 6. Add the file to the log | Google Sheets: Create Spreadsheet Row<br>Spreadsheet: the log sheet. Tab: Log.<br>Date added: [step 5 date_added]. File name: [step 1 Title]. File ID: [step 1 ID]. Type: Meeting notes. Status: [step 5 status]. Notes: [step 5 note]. |
| 7. Split into paths | Paths, with 2 paths |
| 8. Path A: Too short to write up | Continue if [step 5 enough] is exactly no. |
| 9. Tell the team the file was too short | Slack: Send Channel Message<br>Channel, bot name Automation Bot. Message: file name, [step 5 note], "No notes or tasks were made.", link to the file. |
| 10. Path B: Enough to write up | Continue if [step 5 enough] is exactly yes. |
| 11. Write the meeting notes | AI by Zapier<br>Paste `ai-instructions/1-meeting-notes.txt`. Inputs: file_name = [step 1 Title], transcript = [step 5 transcript].<br>Outputs: meeting_title, meeting_date, summary, decisions, action_items, open_questions. |
| 12. Ask a person to approve the notes | Human in the Loop: Request Approval<br>Message: say which file, "You can edit anything", and "Nothing is created or posted until you approve".<br>Content: the 6 outputs from step 11, named Meeting title, Meeting date, Summary, Decisions, Action items, Open questions.<br>Buttons: Approve, Decline. If declined: continue. Allow edits: Yes. Send by: Slack channel. No answer in 7 days: end. |
| 13. Split into paths | Paths, with 2 paths |
| 14. Path A: Approved | Continue if [step 12 Decision] is exactly approved.<br>Use Decision, not Status. |
| 15. Get the approved text ready | Code: Run JavaScript<br>Inputs from the Edited Content of step 12: title, date, summary, decisions, actions, questions. Paste `code/2-prepare-notes.js`. |
| 16. Save the notes as a Google Doc | Google Docs: Create Document from Text<br>Name: [step 15 doc_title]. Content: [step 15 doc_html]. Folder: Finished documents. |
| 17. Mark the file as done in the log | Google Sheets: Update Spreadsheet Row<br>Row: [step 6 ID]. Status: Done. Tasks made: [step 15 task_count]. Finished document: [step 16 link]. |
| 18. Post the summary in Slack | Slack: Send Channel Message<br>[doc_title], [Edited Content Summary], Decisions: [slack_decisions], Action items: [slack_tasks], link from step 16. |
| 19. Only continue if there are tasks | Filter<br>Continue if [step 15 has_tasks] is exactly yes. |
| 20. Go through the tasks one by one | Looping: Create Loop From Line Items<br>name = [task_name], owner = [task_owner], due_text = [task_due_text], due = [task_due]. Trim spaces: Yes. Stop after 30. |
| 21. Create the ClickUp task | ClickUp: Create Task<br>List: Pennock Vale - Client Tasks. Name: [step 20 name]. Due date: [step 20 due]. Description: owner, due_text, [doc_title] and the link from step 16. |
| 22. Path B: Declined | Continue if [step 12 Decision] does not exactly match approved. |
| 23. Mark the file as declined in the log | Google Sheets: Update Spreadsheet Row<br>Row: [step 6 ID]. Status: Declined. Tasks made: 0. Notes: "A person declined these notes. Nothing was created or posted." |

## Zap 2: Pennock Vale - Process Notes to SOP Guide

Copy Zap 1 and change these steps. Steps 2, 3, 7, 8, 10 and 13 stay the same.

| Step | App, action and settings |
|---|---|
| 1. New file in the Processes folder | Google Drive: New File in Folder<br>Folder: Processes. |
| 4. Read the process notes | Google Docs: Get Document Content<br>Document: [step 1 ID]. |
| 5. Check there is enough to write up | Code: Run JavaScript<br>Input text = [step 4 Text Content]. Paste `code/3-check-process-notes.js`. Set the time zone. |
| 6. Add the file to the log | Same as Zap 1, but Type: Step-by-step guide. |
| 9. Tell the team the file was too short | Same as Zap 1, but say "No guide was made." |
| 11. Write the step-by-step guide | AI by Zapier<br>Paste `ai-instructions/2-process-guide.txt`. Inputs: file_name = [step 1 Title], process_text = [step 5 text].<br>Outputs: guide_title, purpose, who_does_it, what_you_need, steps, final_check, questions. |
| 12. Ask a person to approve the guide | Same settings as Zap 1. Content: Guide title, Purpose, Who does it, What you need, Steps, Final check, Questions to answer. |
| 14. Path A: Approved | Continue if [step 12 Decision] is exactly approved. |
| 15. Get the approved text ready | Code: Run JavaScript<br>Inputs from the Edited Content of step 12: title, purpose, who, needs, steps, final, questions. Paste `code/4-prepare-guide.js`. |
| 16. Save the guide as a Google Doc | Google Docs: Create Document from Text<br>Name: [doc_title]. Content: [doc_html]. Folder: Finished documents. |
| 17. Mark the file as done in the log | Google Sheets: Update Spreadsheet Row<br>Status: Done. Tasks made: 0. Finished document: [step 16 link]. |
| 18. Share the guide in Slack | Slack: Send Channel Message<br>[Edited Content Guide title], [Edited Content Purpose], Steps: [step_count], Questions to answer: [slack_questions], link from step 16. |
| 19. Path B: Declined | Continue if [step 12 Decision] does not exactly match approved. |
| 20. Mark the file as declined in the log | Google Sheets: Update Spreadsheet Row<br>Status: Declined. Tasks made: 0. Notes: "A person declined this guide. Nothing was created or posted." |

## Zap 3: Pennock Vale - Failure Alert

| Step | App, action and settings |
|---|---|
| 1. A Zap has failed | Zapier Manager: New Zap Error<br>Leave the Zap field empty. |
| 2. Only continue for Pennock Vale Zaps | Filter<br>Continue if [step 1 Root ID] is exactly the ID of Zap 1, or exactly the ID of Zap 2.<br>Do not use Title. It holds the name of the first step, not the Zap. |
| 3. Tell the team in Slack | Slack: Send Channel Message<br>Client: Pennock Vale. It started from: [Title]. Step that failed: [Node Title] ([Service]). What went wrong: [Message]. Link: [Zap Run Link]. |

## Log sheet columns

Date added, File name, File ID, Type, Status, Tasks made, Finished document, Notes. Status is one of: Waiting for approval, Too short, Done, Declined.
