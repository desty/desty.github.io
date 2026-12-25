// MCP server: play_game. VISUAL=1 returns screenshots, VISUAL=0 returns only screen text, fps and errors.
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { appendFileSync } from 'node:fs';
import { z } from 'zod';
import { play } from './player.mjs';
const visual = process.env.VISUAL === '1', dir = process.env.GAME_DIR, log = process.env.PLAY_LOG;
const step = { keys: z.array(z.string()).describe('Keys held during this step, e.g. ["ArrowUp","ArrowLeft"]. Empty array = no key.'), ms: z.number().int().min(50).max(60000).describe('How long to hold them') };
if (visual) step.screenshot = z.boolean().optional().describe('Screenshot at the end of the step while keys are held (default true)');
const server = new McpServer({ name: 'game', version: '1.0.0' });
server.registerTool('play_game', {
  description: `Load index.html fresh in a real browser (1280x720) and play it by running key steps in order. Returns, for each step, the text on the page and the frame rate${visual ? ', plus a screenshot' : ''}. Also returns JavaScript errors and warnings. Max 20 steps, 120 seconds in total.`,
  inputSchema: { steps: z.array(z.object(step)).min(1).max(20) },
  annotations: { readOnlyHint: true, destructiveHint: false, openWorldHint: false },
}, async ({ steps }) => {
  try {
    if (steps.reduce((a, s) => a + s.ms, 0) > 120000) throw new Error('steps exceed 120 seconds in total');
    const r = await play(dir, steps, { shots: visual });
    const content = [];
    r.steps.forEach((s, i) => {
      content.push({ type: 'text', text: `step ${i + 1} keys=${s.keys.join('+') || 'none'} ms=${s.ms} fps=${s.fps} text: ${s.text}` });
      if (s.shot) content.push({ type: 'image', data: s.shot.toString('base64'), mimeType: 'image/jpeg' });
    });
    content.push({ type: 'text', text: r.errors.length ? 'errors:\n' + r.errors.join('\n') : 'errors: none' });
    if (log) appendFileSync(log, JSON.stringify({ t: Date.now(), steps: steps.length, ms: steps.reduce((a, s) => a + s.ms, 0), shots: r.steps.filter(s => s.shot).length, errors: r.errors.length }) + '\n');
    return { content };
  } catch (e) { return { isError: true, content: [{ type: 'text', text: String(e.message || e) }] }; }
});
await server.connect(new StdioServerTransport());
