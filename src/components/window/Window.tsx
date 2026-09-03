import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import { useDesktop } from '../../context/DesktopContext';
import dragElement from '../../utils/dragElement';
import resizeElement from '../../utils/resizeElement';
import type { MenuDefinition } from '../../types/desktop';
import MenuBar from './MenuBar';

type WindowProps = {
	windowId: string;
	menus?: MenuDefinition[];
	toolbar?: ReactNode;
	statusLeft?: ReactNode;
	statusRight?: ReactNode;
	innerClassName?: string;
	children: ReactNode;
};

const Window = ({
	windowId,
	menus,
	toolbar,
	statusLeft,
	statusRight,
	innerClassName,
	children,
}: WindowProps) => {
	const {
		windows,
		focusedId,
		focusWindow,
		closeWindow,
		minimizeWindow,
		toggleMaximize,
		updateWindowBounds,
		resizeWindow,
	} = useDesktop();
	const windowState = windows.find((item) => item.id === windowId);
	const containerRef = useRef<HTMLDivElement>(null);
	const titleRef = useRef<HTMLDivElement>(null);
	const resizeRef = useRef<HTMLButtonElement>(null);

	useEffect(() => {
		if (!containerRef.current || !titleRef.current || !windowState || windowState.maximized) return;
		dragElement(containerRef.current, titleRef.current, (x, y) => {
			updateWindowBounds(windowId, x, y);
		});
	}, [windowId, windowState, updateWindowBounds]);

	useEffect(() => {
		if (!containerRef.current || !resizeRef.current || !windowState || windowState.maximized) return;
		return resizeElement(containerRef.current, resizeRef.current, (width, height) => {
			resizeWindow(windowId, width, height);
		});
	}, [windowId, windowState, resizeWindow]);

	if (!windowState || windowState.minimized) return null;

	const isFocused = focusedId === windowId;
	const classNames = ['container'];
	if (windowState.maximized) classNames.push('maximized');
	if (isFocused) classNames.push('focused');

	const innerClasses = ['container-inner'];
	if (innerClassName) innerClasses.push(innerClassName);

	const restoreGlyph = windowState.maximized ? '❐' : '□';

	return (
		<div
			className={classNames.join(' ')}
			ref={containerRef}
			style={{
				top: windowState.maximized ? 0 : windowState.y,
				left: windowState.maximized ? 0 : windowState.x,
				width: windowState.maximized ? '100%' : windowState.width,
				height: windowState.maximized ? undefined : windowState.height,
				zIndex: windowState.zIndex,
			}}
			onMouseDown={() => focusWindow(windowId)}
		>
			<div
				className={isFocused ? 'title active' : 'title'}
				ref={titleRef}
				onDoubleClick={() => toggleMaximize(windowId)}
			>
				<div className='pull-right'>
					<button type='button' className='minimize' onClick={() => minimizeWindow(windowId)} aria-label='Minimize'>
						_
					</button>
					<button type='button' className='expand' onClick={() => toggleMaximize(windowId)} aria-label='Maximize'>
						{restoreGlyph}
					</button>
					<button type='button' className='times' onClick={() => closeWindow(windowId)} aria-label='Close'>
						X
					</button>
				</div>
				<h1>
					<img alt='' src={windowState.icon} className='title-icon' />
					{windowState.title}
				</h1>
			</div>
			{menus && menus.length > 0 && <MenuBar menus={menus} />}
			{toolbar}
			<div className={innerClasses.join(' ')}>{children}</div>
			{(statusLeft || statusRight) && (
				<div className='statusbar'>
					<div className='left'>{statusLeft}</div>
					<div className='right'>{statusRight}</div>
				</div>
			)}
			{!windowState.maximized && (
				<button type='button' className='resize-handle' ref={resizeRef} aria-label='Resize' />
			)}
		</div>
	);
};

export default Window;
