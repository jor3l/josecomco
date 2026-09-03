import { useEffect, useRef } from 'react';
import { DESKTOP_ICONS } from '../../data/apps';
import { useDesktop } from '../../context/DesktopContext';
import dragElement from '../../utils/dragElement';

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
		</ul>
	);
};

export default DesktopIcons;
