import { NextApiRequest, NextApiResponse } from 'next';
import formidable from 'formidable';
import fs from 'fs';
import path from 'path';
import os from 'os';

export const config = {
  api: {
    bodyParser: false,
  },
};

interface Attachment {
  id: string;
  name: string;
  path: string; // relative path or URL
  taskId: string;
  createdAt: string;
  user: string;
}

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const method = req.method;

  // POST - upload an attachment to a task
  if (method === 'POST') {
    if (req.method !== 'POST') {
      return res.status(405).json({ error: 'Method not allowed' });
    }

    return new Promise((resolve) => {
      const form = formidable({
        uploadDir: fs.mkdtempSync(path.join(os.tmpdir(), 'taskora-attachments')),
        keepExtensions: true,
        maxFiles: 1,
        maxFileSize: 10 * 1024 * 1024, // 10MB
      });

      form.parse(req, (err, fields, files) => {
        if (err) {
          return res.status(400).json({ error: 'Failed to parse form data' });
        }

        const file = files.file as any;
        if (!file) {
          return res.status(400).json({ error: 'No file uploaded' });
        }

        const { taskId } = fields.taskId ? { taskId: fields.taskId[0] } : {};
        if (!taskId) {
          return res.status(400).json({ error: 'Task ID is required' });
        }

        // In a real app, move the file to permanent storage
        // For now, just return file info
        const attachment: Attachment = {
          id: Date.now().toString(),
          name: file.originalName || file.newFilename || file.newName || 'unknown',
          path: '/attachments/' + (file.newFilename || file.newName || 'unknown'),
          taskId: taskId,
          createdAt: new Date().toISOString(),
          user: 'you',
        };

        // In a real app, this would be: prisma.attachment.create({ data: attachment });
        // For now, return the created attachment
        return res.status(200).json(attachment);
      });
    });
  }

  // Method not allowed
  return res.status(405).json({ error: 'Method not allowed' });
}