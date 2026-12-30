# Ticket: 006 - Task Attachments

## Problem Statement
Users need to upload files/attachments to a task and view existing attachments. Attachments support file sharing related to the work item.

## User Stories
1. As a user, I want to upload an attachment to a task, so that I can share files related to the work.
2. As a user, I want to see a list of attachments on a task, so that I can access shared files.
3. As a user, I want to download or view attachments, so that I can use the shared files.

## Implementation Decisions (from Spec)
- **API**: `POST /api/tasks/[id]/attachments` — upload attachment to task
- **Attachment model**: `Attachment` with `name`, `path` (relative to public/ or cloud URL), `task`, `createdAt`, `user`
- **File upload**: Standard HTML `<input type="file">` or drag-and-drop into the task area
- **Storage**: Path stored relative to `public/` folder or as cloud URL; file saved to `public/attachments/` directory
- **Canonical term**: `Attachment`; maps to the `Attachment` Prisma model

## Acceptance Criteria
- [ ] User can select a file via file input to attach to a task
- [ ] Attachment appears in a list below the task with the file name
- [ ] Clicking an attachment name downloads or opens the file
- [ ] Attachment is associated with the correct task via `taskId`
- [ ] Attachment data persists when task is updated or board is switched

## Test Decisions
- Vitest: `POST /api/tasks/[id]/attachments` creates attachment and returns attachment JSON
- Vitest: file upload form selects a file and submits successfully
- Playwright: upload attachment, verify it appears in the attachment list

## Out of Scope
- Image preview/thumbnail generation (file name display only for MVP)
- Virus scanning or file type validation beyond extension check

## Definition of Done
- `npm run build` compiles cleanly
- Vitest tests pass
- Code review approved
- Feature verified at `localhost:3000`