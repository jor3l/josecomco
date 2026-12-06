import { useEffect, useRef } from 'react';
import { DESKTOP_ICONS } from '../../data/apps';
import { useDesktop } from '../../context/DesktopContext';
import dragElement from '../../utils/dragElement';
import { AVATAR_PATH, avatarUrl } from '../../config';

// The monitor icon that opens the talking avatar, shown only when an avatar URL is configured.
const AI_ICON =
	'data:image/svg+xml,' +
	encodeURIComponent(
		'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" shape-rendering="crispEdges"><path fill="#22252b" d="M3 3h27v21H3zM9 27h16v3H9z"/><path fill="#fff" d="M2 2h27v20H2zM13 22h6v5h-6z"/><path fill="#b4bdc7" d="M3 4h24v17H3zM6 26h18v3H6z"/><path fill="#123c69" d="M5 6h20v13H5z"/><path fill="#98deff" d="M16 7h2v3h3v2h-3v4h-2v-4h-3v-2h3zM7 13h2v2h2v2H7z"/></svg>'
	);

const DesktopIcons = () => {
	const { openApp, selectedDesktopIcon, setSelectedDesktopIcon } = useDesktop();
	const listRef = useRef<HTMLUListElement>(null);

	useEffect(() => {
		const icons = listRef.current?.querySelectorAll<HTMLLIElement>('.icons > li');
		if (!icons) return;
		for (let i = 0; i < icons.length; i += 1) {
			const icon = icons[i];
			window.setTimeout(() => {
				const image = icon.querySelector('img');
				if (image) image.style.display = 'block';
				dragElement(icon);
			}, Math.random() * 5000);
		}
	}, []);

	return (
		<ul className='icons' ref={listRef}>
			{DESKTOP_ICONS.map((item) => {
				const selected = selectedDesktopIcon === item.id;
				return (
					<li
						key={item.id}
						className={selected ? 'desktop-icon selected' : 'desktop-icon'}
						onClick={(event) => {
							event.stopPropagation();
							setSelectedDesktopIcon(item.id);
						}}
						onDoubleClick={(event) => {
							event.stopPropagation();
							openApp(item.id);
						}}
					>
						<img alt='' src={item.icon} />
						<span>{item.label}</span>
					</li>
				);
			})}
			{avatarUrl && (
				<li
					className={selectedDesktopIcon === 'jose-ai' ? 'desktop-icon selected' : 'desktop-icon'}
					onClick={(event) => {
						event.stopPropagation();
						setSelectedDesktopIcon('jose-ai');
					}}
					onDoubleClick={(event) => {
						event.stopPropagation();
						window.location.assign(AVATAR_PATH);
					}}
				>
					<img alt='' src={AI_ICON} />
					<span>JoseAI</span>
				</li>
			)}
		</ul>
	);
};

export default DesktopIcons;
