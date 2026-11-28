import type { APIRoute } from 'astro';
import { feed } from '../lib/feeds';

export const GET: APIRoute = () => feed('atom', '/atom.xml');
