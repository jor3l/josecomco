import { useState } from 'react';
import type { FormEvent } from 'react';
import { useDesktop } from '../../context/DesktopContext';
import type { MenuDefinition } from '../../types/desktop';
import Window from '../window/Window';

const HOME_URL = 'home:jose';
const FAVORITES = [
	{ label: 'Jose.com.co', url: HOME_URL },
	{ label: 'GitHub', url: 'https://github.com/jor3l' },
	{ label: 'LinkedIn', url: 'https://linkedin.com/in/jor3l' },
];

type InternetExplorerProps = {
	windowId: string;
};

const InternetExplorer = ({ windowId }: InternetExplorerProps) => {
	const { openApp, closeWindow } = useDesktop();
	const [address, setAddress] = useState(HOME_URL);
	const [current, setCurrent] = useState(HOME_URL);
	const [history, setHistory] = useState<string[]>([HOME_URL]);
	const [historyIndex, setHistoryIndex] = useState(0);
	const [status, setStatus] = useState('Document: Done');

	const navigate = (url: string, push = true) => {
		const next = url.trim() || HOME_URL;
		setCurrent(next);
		setAddress(next);
		if (push) {
			const trail = history.slice(0, historyIndex + 1);
			trail.push(next);
			setHistory(trail);
			setHistoryIndex(trail.length - 1);
		}
		setStatus(next === HOME_URL ? 'Document: Done' : `Opening ${next}...`);
	};

	const goBack = () => {
		if (historyIndex === 0) return;
		const nextIndex = historyIndex - 1;
		setHistoryIndex(nextIndex);
		navigate(history[nextIndex], false);
	};

	const goForward = () => {
		if (historyIndex >= history.length - 1) return;
		const nextIndex = historyIndex + 1;
		setHistoryIndex(nextIndex);
		navigate(history[nextIndex], false);
	};

	const onSubmit = (event: FormEvent) => {
		event.preventDefault();
		navigate(address);
	};

	const menus: MenuDefinition[] = [
		{
			id: 'file',
			label: 'File',
			accessKey: 'F',
			items: [
				{ id: 'new', label: 'New', shortcut: 'Ctrl+N', onClick: () => navigate(HOME_URL) },
				{ id: 'open', label: 'Open...', onClick: () => setStatus('Type an address and press Enter.') },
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
					id: 'copy',
					label: 'Copy Address',
					onClick: () => {
						void navigator.clipboard.writeText(current === HOME_URL ? 'https://jose.com.co' : current);
						setStatus('Address copied.');
					},
				},
			],
		},
		{
			id: 'view',
			label: 'View',
			accessKey: 'V',
			items: [
				{ id: 'refresh', label: 'Refresh', shortcut: 'F5', onClick: () => navigate(current, false) },
				{ id: 'stop', label: 'Stop', onClick: () => setStatus('Stopped.') },
			],
		},
		{
			id: 'favorites',
			label: 'Favorites',
			accessKey: 'A',
			items: FAVORITES.map((favorite) => ({
				id: favorite.url,
				label: favorite.label,
				onClick: () => navigate(favorite.url),
			})),
		},
		{
			id: 'help',
			label: 'Help',
			accessKey: 'H',
			items: [
				{
					id: 'about',
					label: 'About Internet Explorer',
					onClick: () =>
						openApp('about', {
							aboutTitle: 'About Internet Explorer',
							aboutBody: 'Microsoft Internet Explorer 4.0\nJoseOS edition\nCopyright © 1997 Microsoft Corporation.',
						}),
				},
			],
		},
	];

	const showHome = current === HOME_URL;
	const externalUrl = current.startsWith('http') ? current : '';

	return (
		<Window
			windowId={windowId}
			menus={menus}
			toolbar={
				<div className='ie-toolbar'>
					<div className='ie-buttons'>
						<button type='button' disabled={historyIndex === 0} onClick={goBack}>
							Back
						</button>
						<button type='button' disabled={historyIndex >= history.length - 1} onClick={goForward}>
							Forward
						</button>
						<button type='button' onClick={() => setStatus('Stopped.')}>
							Stop
						</button>
						<button type='button' onClick={() => navigate(current, false)}>
							Refresh
						</button>
						<button type='button' onClick={() => navigate(HOME_URL)}>
							Home
						</button>
					</div>
					<form className='ie-address' onSubmit={onSubmit}>
						<label htmlFor='ie-address'>Address</label>
						<input id='ie-address' value={address} onChange={(event) => setAddress(event.target.value)} />
						<button type='submit'>Go</button>
					</form>
				</div>
			}
			statusLeft={status}
			statusRight='Internet'
			innerClassName='ie-inner'
		>
			{showHome ? (
				<div className='ie-home'>
					<h2>Welcome to the Internet</h2>
					<p>Microsoft Internet Explorer 4.0 — JoseOS</p>
					<ul>
						<li>
							<button type='button' onClick={() => navigate('https://github.com/jor3l')}>
								GitHub / jor3l
							</button>
						</li>
						<li>
							<button type='button' onClick={() => navigate('https://linkedin.com/in/jor3l')}>
								LinkedIn
							</button>
						</li>
						<li>
							<button type='button' onClick={() => openApp('wordpad')}>
								Open portfolio.rtf
							</button>
						</li>
					</ul>
				</div>
			) : (
				<div className='ie-frame-wrap'>
					<iframe title={current} src={externalUrl} className='ie-frame' />
					<p className='ie-fallback'>
						If this page is blank, the site blocked embedding.{' '}
						<a href={externalUrl} target='_blank' rel='noreferrer'>
							Open in a new window
						</a>
					</p>
				</div>
			)}
		</Window>
	);
};

export default InternetExplorer;
