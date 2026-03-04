import { Router } from 'express';
import fs from 'node:fs/promises';
import path from 'node:path';

const router = Router();
const reportDirectory = path.resolve('server', 'reports');

router.post('/', async (req, res) => {
  try {
    const report = {
      createdAt: new Date().toISOString(),
      ...req.body
    };

    await fs.mkdir(reportDirectory, { recursive: true });
    const fileName = `report-${Date.now()}.json`;
    const filePath = path.join(reportDirectory, fileName);

    await fs.writeFile(filePath, JSON.stringify(report, null, 2), 'utf-8');

    res.status(201).json({ message: 'Report saved.', fileName });
  } catch (error) {
    res.status(500).json({ message: 'Failed to save report.' });
  }
});

export default router;
