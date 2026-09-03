import { useEffect, useRef, useState } from 'react';
import career from '../../data/career';
import experience from '../../data/experience';
import { useDesktop } from '../../context/DesktopContext';
import type { MenuDefinition } from '../../types/desktop';
import Window from '../window/Window';
import welcome from '../../img/welcome4.gif';
import hand from '../../img/haut_page.gif';
import newGif from '../../img/new.gif';
import canada from '../../img/canada.gif';

const PORTFOLIO_TITLE = 'portfolio.rtf - WordPad';
const UNTITLED_TITLE = 'Document - WordPad';
const SAVED_BY = 'Last saved by Jose Vera on Sep 3, 2026.';

const buildPortfolioHtml = (): string => {
	const jobs = experience
		.map((item, index) => {
			const badge = index === 0 ? `<img alt="new" src="${newGif}" />` : '';
			const paragraphs = item.description.map((desc) => `<p>${desc}</p>`).join('');
			return `<tr>
				<td><img alt="${item.company}" src="${item.logoUrl}" width="71" height="71" /></td>
				<td>
					<h3>${badge}${item.role}</h3>
					<p><strong>${item.company}</strong></p>
					<p>${item.period}</p>
					<p>${item.location}</p>
					${paragraphs}
				</td>
			</tr>`;
		})
		.join('');

	const summary = career.about.summary.map((item) => `<p>${item}</p>`).join('');

	return `<p style="text-align:center"><img alt="WELCOME!" src="${welcome}" /></p>
		<p style="text-align:center"><img height="20" alt="Canada flag" src="${canada}" /> Currently based in Ottawa, ON. <img height="20" alt="Canada flag" src="${canada}" /></p>
		<hr />
		<p style="text-align:center"><img alt="IMPORTANT!" src="${hand}" /></p>
		<h2>About</h2>
		${summary}
		<table border="1" cellpadding="5">${jobs}</table>`;
};

type DocumentKind = 'portfolio' | 'untitled';

type WordPadAppProps = {
	windowId: string;
};

const WordPadApp = ({ windowId }: WordPadAppProps) => {
	const { openApp, closeWindow, updateWindowTitle } = useDesktop();
	const editorRef = useRef<HTMLDivElement>(null);
	const [kind, setKind] = useState<DocumentKind>('portfolio');
	const [revision, setRevision] = useState(0);
	const [saved, setSaved] = useState(true);
	const [showFormat, setShowFormat] = useState(true);
	const [showStatus, setShowStatus] = useState(true);
	const [status, setStatus] = useState('Read-only');
	const locked = kind === 'portfolio';

	useEffect(() => {
		if (!editorRef.current) return;
		if (kind === 'portfolio') {
			editorRef.current.innerHTML = buildPortfolioHtml();
			return;
		}
		editorRef.current.innerHTML = '<p></p>';
	}, [kind, revision]);

	useEffect(() => {
		if (kind === 'portfolio') {
			updateWindowTitle(windowId, PORTFOLIO_TITLE);
			return;
		}
		updateWindowTitle(windowId, UNTITLED_TITLE);
	}, [kind, windowId, updateWindowTitle]);

	const confirmLeaveUntitled = () => {
		if (kind === 'untitled' && !saved) {
			return window.confirm('Discard changes to Document?');
		}
		return true;
	};

	const openPortfolio = () => {
		if (!confirmLeaveUntitled()) return;
		setKind('portfolio');
		setRevision((value) => value + 1);
		setSaved(true);
		setStatus('Read-only');
	};

	const createDocument = () => {
		if (!confirmLeaveUntitled()) return;
		setKind('untitled');
		setRevision((value) => value + 1);
		setSaved(true);
		setStatus('Untitled');
	};

	const runCommand = (command: string, value?: string) => {
		if (locked && command !== 'copy' && command !== 'selectAll') return;
		editorRef.current?.focus();
		document.execCommand(command, false, value);
		if (locked) return;
		setSaved(false);
		setStatus(command);
	};

	let statusRight = SAVED_BY;
	if (!locked && !saved) {
		statusRight = 'Unsaved changes';
	} else if (!locked) {
		statusRight = 'Untitled';
	}

	const menus: MenuDefinition[] = [
		{
			id: 'file',
			label: 'File',
			accessKey: 'F',
			items: [
				{ id: 'new', label: 'New', shortcut: 'Ctrl+N', onClick: createDocument },
				{ id: 'open', label: 'Open...', shortcut: 'Ctrl+O', onClick: openPortfolio },
				{
					id: 'save',
					label: 'Save',
					shortcut: 'Ctrl+S',
					disabled: locked,
					onClick: () => {
						setSaved(true);
						setStatus('Document saved');
					},
				},
				{
					id: 'saveas',
					label: 'Save As...',
					disabled: locked,
					onClick: () => {
						setSaved(true);
						setStatus('Document saved');
					},
				},
				{ id: 'sep-file', label: '', separator: true },
				{
					id: 'print',
					label: 'Print...',
					shortcut: 'Ctrl+P',
					onClick: () => window.print(),
				},
				{ id: 'sep-file-2', label: '', separator: true },
				{ id: 'exit', label: 'Exit', onClick: () => closeWindow(windowId) },
			],
		},
		{
			id: 'edit',
			label: 'Edit',
			accessKey: 'E',
			items: [
				{ id: 'undo', label: 'Undo', shortcut: 'Ctrl+Z', disabled: locked, onClick: () => runCommand('undo') },
				{ id: 'sep-edit', label: '', separator: true },
				{ id: 'cut', label: 'Cut', shortcut: 'Ctrl+X', disabled: locked, onClick: () => runCommand('cut') },
				{ id: 'copy', label: 'Copy', shortcut: 'Ctrl+C', onClick: () => runCommand('copy') },
				{ id: 'paste', label: 'Paste', shortcut: 'Ctrl+V', disabled: locked, onClick: () => runCommand('paste') },
				{ id: 'sep-edit-2', label: '', separator: true },
				{ id: 'select', label: 'Select All', shortcut: 'Ctrl+A', onClick: () => runCommand('selectAll') },
				{ id: 'find', label: 'Find...', shortcut: 'Ctrl+F', onClick: () => openApp('find') },
			],
		},
		{
			id: 'view',
			label: 'View',
			accessKey: 'V',
			items: [
				{ id: 'format', label: 'Format Bar', checked: showFormat, onClick: () => setShowFormat((value) => !value) },
				{ id: 'status', label: 'Status Bar', checked: showStatus, onClick: () => setShowStatus((value) => !value) },
			],
		},
		{
			id: 'insert',
			label: 'Insert',
			accessKey: 'I',
			items: [
				{
					id: 'date',
					label: 'Date and Time...',
					disabled: locked,
					onClick: () => runCommand('insertText', new Date().toLocaleString()),
				},
			],
		},
		{
			id: 'help',
			label: 'Help',
			accessKey: 'H',
			items: [
				{
					id: 'topics',
					label: 'Help Topics',
					onClick: () =>
						openApp('help', {
							helpTitle: 'WordPad Help',
							helpBody:
								'portfolio.rtf was saved by Jose Vera and is read-only. Use File > New to start a document you can edit, or File > Open to return to the portfolio.',
						}),
				},
				{
					id: 'about',
					label: 'About WordPad',
					onClick: () =>
						openApp('about', {
							aboutTitle: 'About WordPad',
							aboutBody: `WordPad\nJoseOS edition\n${SAVED_BY}`,
						}),
				},
			],
		},
	];

	const pageClass = locked ? 'wordpad-page read-only' : 'wordpad-page';

	return (
		<Window
			windowId={windowId}
			menus={menus}
			toolbar={
				showFormat ? (
					<div className='wordpad-format'>
						<button type='button' disabled={locked} onClick={() => runCommand('bold')}>
							B
						</button>
						<button type='button' disabled={locked} onClick={() => runCommand('italic')}>
							I
						</button>
						<button type='button' disabled={locked} onClick={() => runCommand('underline')}>
							U
						</button>
						<button type='button' disabled={locked} onClick={() => runCommand('justifyLeft')}>
							Left
						</button>
						<button type='button' disabled={locked} onClick={() => runCommand('justifyCenter')}>
							Center
						</button>
					</div>
				) : undefined
			}
			statusLeft={showStatus ? status : undefined}
			statusRight={showStatus ? statusRight : undefined}
			innerClassName='wordpad-inner'
		>
			<div
				key={revision}
				ref={editorRef}
				className={pageClass}
				contentEditable={!locked}
				suppressContentEditableWarning
				onInput={() => {
					if (locked) return;
					setSaved(false);
					setStatus('Editing');
				}}
			/>
		</Window>
	);
};

export default WordPadApp;
