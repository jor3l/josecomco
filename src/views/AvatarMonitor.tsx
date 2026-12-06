import { useEffect, useRef } from 'react';
import { CLASSIC_PATH, CV_PATH } from '../config';
import './avatar-monitor.css';

type Props = { url: URL };

// Messages the avatar page may send to this site. Anything else, or anything from another origin, is ignored.
//   { type: 'virtualme:navigate', to: 'classic' | 'cv' }  open the classic desktop or the CV in this tab
//   { type: 'virtualme:status', state: 'maintenance' }    the avatar is off: show the classic desktop instead
const AvatarMonitor = ({ url }: Props) => {
	const frame = useRef<HTMLIFrameElement>(null);

	useEffect(() => {
		const onMessage = (event: MessageEvent) => {
			if (event.origin !== url.origin || event.source !== frame.current?.contentWindow) return;
			const data = event.data;
			if (!data || typeof data !== 'object') return;
			if (data.type === 'virtualme:navigate') {
				if (data.to === 'classic') window.location.assign(CLASSIC_PATH);
				else if (data.to === 'cv') window.location.assign(CV_PATH);
			} else if (data.type === 'virtualme:status' && data.state === 'maintenance') {
				window.location.replace(`${CLASSIC_PATH}&notice=maintenance`);
			}
		};
		window.addEventListener('message', onMessage);
		return () => window.removeEventListener('message', onMessage);
	}, [url]);

	return (<iframe
					ref={frame}
					className='avatar-frame'
					src={url.href}
					title='Virtual Jose'
					allow='microphone; autoplay; fullscreen; clipboard-write'
				/>);

	/*

	return (
		<div className='panasync'>
			<header className='panasync-brand'>
				<img src='/panasync.png' alt='PanaSync Pro P70' />
			</header>
			<div className='screen-lip'>
				<iframe
					ref={frame}
					className='avatar-frame'
					src={url.href}
					title='Virtual Jose'
					allow='microphone; autoplay; fullscreen; clipboard-write'
				/>
			</div>
			<footer className='panasync-controls'>
				<nav className='panasync-links' aria-label='Other ways to explore'>
					<a href={CV_PATH}>CV</a>
					<a href={CLASSIC_PATH}>Classic</a>
				</nav>
				<div aria-hidden='true'>
					<i />
					<i />
					<i />
					<i />
					<b />
					<i />
				</div>
			</footer>
		</div>
	);*/
};

export default AvatarMonitor;
