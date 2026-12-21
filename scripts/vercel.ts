/* writes vercel.json from the posts, so run it after changing a post's aliases */
import { writeFileSync } from 'node:fs';
import { vercelJson } from '../src/lib/vercel.ts';

writeFileSync('vercel.json', vercelJson());
