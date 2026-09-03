import type { MailMessage } from '../types/desktop';

export const initialMail: MailMessage[] = [
	{
		id: 'mail-1',
		folder: 'inbox',
		from: 'Microsoft Exchange',
		to: 'Jose Vera',
		subject: 'Welcome to Microsoft Exchange',
		date: '9/3/2026',
		unread: true,
		body: 'Welcome to Inbox.\n\nThis is a local JoseOS replica of Microsoft Exchange. Double-click a message, compose a new one, or move mail between folders from the File menu.',
	},
	{
		id: 'mail-2',
		folder: 'inbox',
		from: 'jose.com.co',
		to: 'javserpa@gmail.com',
		subject: 'Your latest CV is live',
		date: '9/3/2026',
		unread: true,
		body: 'The portfolio.rtf document on this desktop now matches your latest CV.\n\nOpen it from WordPad, My Documents, or My Briefcase.',
	},
	{
		id: 'mail-3',
		folder: 'inbox',
		from: 'Consensus',
		to: 'Jose Vera',
		subject: 'Platform unification follow-up',
		date: '8/12/2026',
		unread: false,
		body: 'Thanks for leading the ReachSuite integration work. CI/CD and the shared platform architecture are in a much better place.',
	},
	{
		id: 'mail-4',
		folder: 'sent',
		from: 'Jose Vera',
		to: 'recruiting@example.com',
		subject: 'Re: Staff / Team Lead roles',
		date: '7/22/2026',
		unread: false,
		body: 'Thanks for reaching out. I am based in Ottawa and currently Team Lead at Consensus. Happy to share the latest CV — it is also on https://jose.com.co.',
	},
];
