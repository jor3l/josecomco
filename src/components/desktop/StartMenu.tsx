import { useState } from 'react';
import { useDesktop } from '../../context/DesktopContext';
import type { AppId } from '../../types/desktop';

const StartMenu = () => {
	const { openApp, setStartOpen } = useDesktop();
	const [programsOpen, setProgramsOpen] = useState(false);

	const launch = (appId: AppId) => {
		setStartOpen(false);
		openApp(appId);
	};

	return (
		<div className='start-menu' onMouseDown={(event) => event.stopPropagation()}>
			<div className='start-banner'>JoseOS 95</div>
			<ul>
				<li
					className='has-submenu'
					onMouseEnter={() => setProgramsOpen(true)}
					onMouseLeave={() => setProgramsOpen(false)}
				>
					Programs
					{programsOpen && (
						<ul className='start-submenu'>
							<li onClick={() => launch('internet')}>Internet Explorer</li>
							<li onClick={() => launch('wordpad')}>WordPad</li>
							<li onClick={() => launch('inbox')}>Inbox</li>
							<li onClick={() => launch('myComputer')}>Windows Explorer</li>
						</ul>
					)}
				</li>
				<li onClick={() => launch('wordpad')}>Documents</li>
				<li onClick={() => launch('myComputer')}>Settings</li>
				<li onClick={() => launch('find')}>Find</li>
				<li onClick={() => launch('help')}>Help</li>
				<li onClick={() => launch('run')}>Run...</li>
				<li className='menu-separator' />
				<li onClick={() => launch('shutdown')}>Shut Down...</li>
			</ul>
		</div>
	);
};

export default StartMenu;
