import { useEffect, useState } from 'react';
import { clockImage, startButtonImage } from '../../data/iconImages';
import { useDesktop } from '../../context/DesktopContext';
import StartMenu from './StartMenu';

const formatTime = (date: Date) => {
	const parts = date.toLocaleTimeString().split(' ');
	const clock = parts[0].substring(0, parts[0].length - 3);
	return `${clock} ${parts[1] || ''}`.trim();
};

const Taskbar = () => {
	const { windows, focusedId, startOpen, setStartOpen, focusWindow, minimizeWindow } = useDesktop();
	const [time, setTime] = useState(() => formatTime(new Date()));

	useEffect(() => {
		const timer = window.setInterval(() => setTime(formatTime(new Date())), 30000);
		return () => window.clearInterval(timer);
	}, []);

	const visibleTasks = windows.filter((item) => {
		if (item.appId === 'run') return false;
		if (item.appId === 'shutdown') return false;
		if (item.appId === 'about') return false;
		if (item.appId === 'find') return false;
		if (item.appId === 'help') return false;
		if (item.appId === 'properties') return false;
		if (item.appId === 'compose') return false;
		return true;
	});

	return (
		<div className='bar'>
			<button
				type='button'
				className={startOpen ? 'start-button pressed' : 'start-button'}
				onClick={(event) => {
					event.stopPropagation();
					setStartOpen(!startOpen);
				}}
			>
				<img alt='' src={startButtonImage} width='26' height='20' />
				<span>Start</span>
			</button>
			{startOpen && <StartMenu />}
			<div className='task-buttons'>
				{visibleTasks.map((item) => {
					const isActive = focusedId === item.id && !item.minimized;
					return (
						<button
							key={item.id}
							type='button'
							className={isActive ? 'task-button active' : 'task-button'}
							onClick={() => {
								if (isActive) minimizeWindow(item.id);
								else focusWindow(item.id);
							}}
						>
							<img alt='' src={item.icon} />
							<span>{item.title}</span>
						</button>
					);
				})}
			</div>
			<div className='time'>
				<img alt='' src={clockImage} width='17' height='17' />
				<span id='time'>{time}</span>
			</div>
		</div>
	);
};

export default Taskbar;
