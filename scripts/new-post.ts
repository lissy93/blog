/* starts a draft post: npm run new -- <category or uncategorized/any/folder> "Post title" */
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { readCategories, uncategorized } from '../src/lib/content.ts';

const [folder = '', title] = process.argv.slice(2);
const categories = Object.keys(readCategories());

if (!(categories.includes(folder) || folder.split('/')[0] === uncategorized) || !title) {
	console.error(
		`Usage: npm run new -- <${categories.join('|')}|${uncategorized}[/folder]> "Post title"`
	);
	process.exit(1);
}

const slug = title
	.normalize('NFKD')
	.toLowerCase()
	.replace(/['’]/g, '')
	.replace(/[^a-z0-9]+/g, '-')
	.replace(/^-|-$/g, '');
const file = `content/${folder}/${slug}.md`;

if (!slug) {
	console.error('The title needs some letters or numbers to make a file name from');
	process.exit(1);
}

if (existsSync(file)) {
	console.error(`${file} already exists`);
	process.exit(1);
}

const today = new Date().toISOString().slice(0, 10);
mkdirSync(`content/${folder}`, { recursive: true });
writeFileSync(file, `---\ntitle: ${JSON.stringify(title)}\ndate: ${today}\nstatus: draft\n---\n\n`);
console.log(
	`Created ${file}, it shows in npm run dev until you set its status to listed or unlisted`
);
