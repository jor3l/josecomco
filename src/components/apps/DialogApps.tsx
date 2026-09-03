import { useState } from 'react';
import type { FormEvent } from 'react';
import { RUN_ALIASES } from '../../data/apps';
import { useDesktop } from '../../context/DesktopContext';
import type { AppId } from '../../types/desktop';
import Window from '../window/Window';

type DialogProps = {
	windowId: string;
};

export const AboutDialog = ({ windowId }: DialogProps) => {
	const { windows, closeWindow } = useDesktop();
	const payload = windows.find((item) => item.id === windowId)?.payload;
	return (
		<Window windowId={windowId} innerClassName='dialog-inner'>
			<p className='dialog-body'>{payload?.aboutBody || 'JoseOS\nWindows 95-style desktop.'}</p>
			<div className='dialog-actions'>
				<button type='button' onClick={() => closeWindow(windowId)}>
					OK
				</button>
			</div>
		</Window>
	);
};

export const HelpDialog = ({ windowId }: DialogProps) => {
	const { windows, closeWindow } = useDesktop();
	const payload = windows.find((item) => item.id === windowId)?.payload;
	return (
		<Window windowId={windowId} innerClassName='dialog-inner'>
			<h3>{payload?.helpTitle || 'Windows Help'}</h3>
			<p className='dialog-body'>{payload?.helpBody || 'Double-click desktop icons to open programs. Use the Start menu or the taskbar to switch windows.'}</p>
			<div className='dialog-actions'>
				<button type='button' onClick={() => closeWindow(windowId)}>
					OK
				</button>
			</div>
		</Window>
	);
};

export const PropertiesDialog = ({ windowId }: DialogProps) => {
	const { windows, closeWindow, itemById } = useDesktop();
	const payload = windows.find((item) => item.id === windowId)?.payload;
	const item = payload?.itemId ? itemById(payload.itemId) : undefined;
	return (
		<Window windowId={windowId} innerClassName='dialog-inner'>
			<p>
				<strong>Name:</strong> {item?.name || 'Unknown'}
			</p>
			<p>
				<strong>Type:</strong> {item?.typeLabel || 'File'}
			</p>
			<p>
				<strong>Size:</strong> {item?.sizeLabel || '0 bytes'}
			</p>
			<div className='dialog-actions'>
				<button type='button' onClick={() => closeWindow(windowId)}>
					OK
				</button>
			</div>
		</Window>
	);
};

export const RunDialog = ({ windowId }: DialogProps) => {
	const { openApp, closeWindow } = useDesktop();
	const [command, setCommand] = useState('');
	const [error, setError] = useState('');

	const onSubmit = (event: FormEvent) => {
		event.preventDefault();
		const alias = RUN_ALIASES[command.trim().toLowerCase()];
		if (!alias) {
			setError(`Cannot find the file '${command}' (or one of its components).`);
			return;
		}
		closeWindow(windowId);
		openApp(alias);
	};

	return (
		<Window windowId={windowId} innerClassName='dialog-inner'>
			<p>Type the name of a program, folder, document, or Internet resource, and Windows will open it for you.</p>
			<form onSubmit={onSubmit}>
				<label htmlFor='run-open'>Open:</label>{' '}
				<input id='run-open' value={command} onChange={(event) => setCommand(event.target.value)} autoFocus />
				{error && <p className='dialog-error'>{error}</p>}
				<div className='dialog-actions'>
					<button type='submit'>OK</button>
					<button type='button' onClick={() => closeWindow(windowId)}>
						Cancel
					</button>
				</div>
			</form>
		</Window>
	);
};

export const ShutdownDialog = ({ windowId }: DialogProps) => {
	const { closeWindow, restart, shutdown } = useDesktop();
	const [choice, setChoice] = useState<'shutdown' | 'restart'>('shutdown');

	return (
		<Window windowId={windowId} innerClassName='dialog-inner'>
			<p>Are you sure you want to:</p>
			<label>
				<input
					type='radio'
					name='shutdown'
					checked={choice === 'shutdown'}
					onChange={() => setChoice('shutdown')}
				/>
				Shut down the computer?
			</label>
			<label>
				<input type='radio' name='shutdown' checked={choice === 'restart'} onChange={() => setChoice('restart')} />
				Restart the computer?
			</label>
			<div className='dialog-actions'>
				<button
					type='button'
					onClick={() => {
						closeWindow(windowId);
						if (choice === 'restart') restart();
						else shutdown();
					}}
				>
					Yes
				</button>
				<button type='button' onClick={() => closeWindow(windowId)}>
					No
				</button>
			</div>
		</Window>
	);
};

export const FindDialog = ({ windowId }: DialogProps) => {
	const { closeWindow } = useDesktop();
	const [query, setQuery] = useState('');
	const [result, setResult] = useState('');

	const findNext = () => {
		if (!query) return;
		const finder = (window as Window & { find?: (text: string) => boolean }).find;
		const found = finder ? finder(query) : false;
		setResult(found ? 'Found.' : 'The specified text was not found.');
	};

	return (
		<Window windowId={windowId} innerClassName='dialog-inner'>
			<label htmlFor='find-text'>Find what:</label>{' '}
			<input id='find-text' value={query} onChange={(event) => setQuery(event.target.value)} />
			{result && <p>{result}</p>}
			<div className='dialog-actions'>
				<button type='button' onClick={findNext}>
					Find Next
				</button>
				<button type='button' onClick={() => closeWindow(windowId)}>
					Cancel
				</button>
			</div>
		</Window>
	);
};

export const ComposeDialog = ({ windowId }: DialogProps) => {
	const { sendMail, closeWindow } = useDesktop();
	const [to, setTo] = useState('');
	const [subject, setSubject] = useState('');
	const [body, setBody] = useState('');

	return (
		<Window windowId={windowId} innerClassName='dialog-inner compose-inner'>
			<label>
				To:
				<input value={to} onChange={(event) => setTo(event.target.value)} />
			</label>
			<label>
				Subject:
				<input value={subject} onChange={(event) => setSubject(event.target.value)} />
			</label>
			<textarea value={body} onChange={(event) => setBody(event.target.value)} rows={8} />
			<div className='dialog-actions'>
				<button
					type='button'
					onClick={() => {
						sendMail({ from: 'Jose Vera', to, subject, body });
						closeWindow(windowId);
					}}
				>
					Send
				</button>
				<button type='button' onClick={() => closeWindow(windowId)}>
					Cancel
				</button>
			</div>
		</Window>
	);
};

export const appComponent = (appId: AppId) => {
	if (appId === 'about') return AboutDialog;
	if (appId === 'help') return HelpDialog;
	if (appId === 'properties') return PropertiesDialog;
	if (appId === 'run') return RunDialog;
	if (appId === 'shutdown') return ShutdownDialog;
	if (appId === 'find') return FindDialog;
	if (appId === 'compose') return ComposeDialog;
	return null;
};
