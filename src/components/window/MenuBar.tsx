import { useEffect, useRef, useState } from 'react';
import type { MenuDefinition } from '../../types/desktop';

type MenuBarProps = {
	menus: MenuDefinition[];
};

const underlineLabel = (label: string, accessKey: string) => {
	const index = label.toLowerCase().indexOf(accessKey.toLowerCase());
	if (index < 0) return label;
	return (
		<>
			{label.slice(0, index)}
			<u>{label.charAt(index)}</u>
			{label.slice(index + 1)}
		</>
	);
};

const MenuBar = ({ menus }: MenuBarProps) => {
	const [openId, setOpenId] = useState<string | null>(null);
	const barRef = useRef<HTMLUListElement>(null);

	useEffect(() => {
		const onPointerDown = (event: MouseEvent) => {
			if (!barRef.current?.contains(event.target as Node)) {
				setOpenId(null);
			}
		};
		document.addEventListener('mousedown', onPointerDown);
		return () => document.removeEventListener('mousedown', onPointerDown);
	}, []);

	return (
		<ul className='toolbar menu-bar' ref={barRef}>
			{menus.map((menu) => {
				const isOpen = openId === menu.id;
				return (
					<li
						key={menu.id}
						className={isOpen ? 'menu-bar-item open' : 'menu-bar-item'}
						onClick={() => setOpenId(isOpen ? null : menu.id)}
						onMouseEnter={() => {
							if (openId) setOpenId(menu.id);
						}}
					>
						{underlineLabel(menu.label, menu.accessKey)}
						{isOpen && (
							<ul className='menu-dropdown'>
								{menu.items.map((item) => {
									if (item.separator) {
										return <li key={item.id} className='menu-separator' />;
									}
									const classNames = ['menu-command'];
									if (item.disabled) classNames.push('disabled');
									return (
										<li
											key={item.id}
											className={classNames.join(' ')}
											onClick={(event) => {
												event.stopPropagation();
												if (item.disabled || !item.onClick) return;
												item.onClick();
												setOpenId(null);
											}}
										>
											<span>
												{item.checked ? '✓ ' : ''}
												{item.label}
											</span>
											{item.shortcut && <span className='menu-shortcut'>{item.shortcut}</span>}
										</li>
									);
								})}
							</ul>
						)}
					</li>
				);
			})}
		</ul>
	);
};

export default MenuBar;
