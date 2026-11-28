import { site } from './site';

const day = new Intl.DateTimeFormat(site.locale, { dateStyle: 'medium', timeZone: 'UTC' });

/* "17 Apr 2024", the same as the main site */
export const formatDate = (date: Date) => day.format(date);

export const postCount = (count: number) => `${count} ${count === 1 ? 'post' : 'posts'}`;
