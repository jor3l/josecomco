import { useEffect, useRef } from 'react';
import { CLASSIC_PATH, CV_PATH } from '../config';
import './avatar-monitor.css';

type Props = { url: URL };

// The avatar fills the window. It draws its own experience and tells this page when the visitor leaves it.
// Messages from any other origin or window are ignored.
//   { type: 'virtualme:exit' }                            the visitor chose Exit the experience: open the classic desktop
//   { type: 'virtualme:status', state: 'maintenance' }    the avatar is off: classic desktop with the maintenance notice
//   { type: 'virtualme:status', state: 'unavailable' }    conversation cannot continue: classic desktop
//   { type: 'virtualme:navigate', to: 'classic' | 'cv' }  older avatar builds
const AvatarMonitor = ({ url }: Props) => {
	const frame = useRef<HTMLIFrameElement>(null);

	useEffect(() => {
		const onMessage = (event: MessageEvent) => {
			if (event.origin !== url.origin || event.source !== frame.current?.contentWindow) return;
			const data = event.data;
			if (!data || typeof data !== 'object') return;
			if (data.type === 'virtualme:exit') window.location.assign(CLASSIC_PATH);
			else if (data.type === 'virtualme:status' && data.state === 'maintenance') window.location.replace(`${CLASSIC_PATH}&notice=maintenance`);
			else if (data.type === 'virtualme:status' && data.state === 'unavailable') window.location.replace(CLASSIC_PATH);
			else if (data.type === 'virtualme:navigate') {
				if (data.to === 'classic') window.location.assign(CLASSIC_PATH);
				else if (data.to === 'cv') window.location.assign(CV_PATH);
			}
		};
		window.addEventListener('message', onMessage);
		return () => window.removeEventListener('message', onMessage);
	}, [url]);

	return (
		<iframe
			ref={frame}
			className='avatar-frame'
			src={url.href}
			title='Virtual Jose'
			allow='microphone; autoplay; fullscreen; clipboard-write'
		/>
	);
};

export default AvatarMonitor;
