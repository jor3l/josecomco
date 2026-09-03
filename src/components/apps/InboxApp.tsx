import { useState } from 'react';
import { useDesktop } from '../../context/DesktopContext';
import type { MailFolderId, MenuDefinition } from '../../types/desktop';
import Window from '../window/Window';

const FOLDERS: { id: MailFolderId; label: string }[] = [
	{ id: 'inbox', label: 'Inbox' },
	{ id: 'outbox', label: 'Outbox' },
	{ id: 'sent', label: 'Sent Items' },
	{ id: 'deleted', label: 'Deleted Items' },
	{ id: 'drafts', label: 'Drafts' },
];

type InboxAppProps = {
	windowId: string;
};

const InboxApp = ({ windowId }: InboxAppProps) => {
	const { mail, moveMail, markMailRead, openApp, closeWindow } = useDesktop();
	const [folder, setFolder] = useState<MailFolderId>('inbox');
	const [selectedId, setSelectedId] = useState<string | null>(null);

	const messages = mail.filter((message) => message.folder === folder);
	const selected = messages.find((message) => message.id === selectedId) || null;

	const openMessage = (id: string) => {
		setSelectedId(id);
		markMailRead(id);
	};

	const menus: MenuDefinition[] = [
		{
			id: 'file',
			label: 'File',
			accessKey: 'F',
			items: [
				{ id: 'new', label: 'New Message', shortcut: 'Ctrl+N', onClick: () => openApp('compose') },
				{
					id: 'delete',
					label: 'Delete',
					disabled: !selected,
					onClick: () => {
						if (!selected) return;
						moveMail(selected.id, 'deleted');
						setSelectedId(null);
					},
				},
				{ id: 'sep', label: '', separator: true },
				{ id: 'close', label: 'Close', onClick: () => closeWindow(windowId) },
			],
		},
		{
			id: 'edit',
			label: 'Edit',
			accessKey: 'E',
			items: [
				{
					id: 'mark',
					label: 'Mark as Read',
					disabled: !selected,
					onClick: () => selected && markMailRead(selected.id),
				},
			],
		},
		{
			id: 'compose',
			label: 'Compose',
			accessKey: 'C',
			items: [
				{ id: 'new-c', label: 'New Message...', onClick: () => openApp('compose') },
				{
					id: 'reply',
					label: 'Reply',
					disabled: !selected,
					onClick: () => openApp('compose'),
				},
			],
		},
		{
			id: 'help',
			label: 'Help',
			accessKey: 'H',
			items: [
				{
					id: 'about',
					label: 'About Inbox',
					onClick: () =>
						openApp('about', {
							aboutTitle: 'About Inbox',
							aboutBody: 'Microsoft Exchange\nInbox for JoseOS\nYou have mail.',
						}),
				},
			],
		},
	];

	return (
		<Window
			windowId={windowId}
			menus={menus}
			statusLeft={`${messages.length} message(s)`}
			statusRight='Microsoft Exchange'
			innerClassName='inbox-inner'
		>
			<div className='inbox-layout'>
				<ul className='inbox-folders'>
					{FOLDERS.map((item) => (
						<li
							key={item.id}
							className={folder === item.id ? 'selected' : undefined}
							onClick={() => {
								setFolder(item.id);
								setSelectedId(null);
							}}
						>
							{item.label}
						</li>
					))}
				</ul>
				<div className='inbox-main'>
					<table className='inbox-list'>
						<thead>
							<tr>
								<th>From</th>
								<th>Subject</th>
								<th>Received</th>
							</tr>
						</thead>
						<tbody>
							{messages.map((message) => (
								<tr
									key={message.id}
									className={[selectedId === message.id ? 'selected' : '', message.unread ? 'unread' : '']
										.filter(Boolean)
										.join(' ')}
									onClick={() => openMessage(message.id)}
								>
									<td>{message.from}</td>
									<td>{message.subject}</td>
									<td>{message.date}</td>
								</tr>
							))}
						</tbody>
					</table>
					<div className='inbox-preview'>
						{selected ? (
							<>
								<p>
									<strong>From:</strong> {selected.from}
								</p>
								<p>
									<strong>To:</strong> {selected.to}
								</p>
								<p>
									<strong>Subject:</strong> {selected.subject}
								</p>
								<pre>{selected.body}</pre>
							</>
						) : (
							<p>Select a message to preview it.</p>
						)}
					</div>
				</div>
			</div>
		</Window>
	);
};

export default InboxApp;
