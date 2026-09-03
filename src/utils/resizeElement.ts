const MIN_WIDTH = 280;
const MIN_HEIGHT = 180;

const resizeElement = (
	elmnt: HTMLElement,
	handle: HTMLElement,
	onEnd?: (width: number, height: number) => void,
): (() => void) => {
	const onMouseDown = (e: MouseEvent) => {
		e.preventDefault();
		e.stopPropagation();
		const startX = e.clientX;
		const startY = e.clientY;
		const startW = elmnt.offsetWidth;
		const startH = elmnt.offsetHeight;

		const onMove = (ev: MouseEvent) => {
			ev.preventDefault();
			const width = Math.max(MIN_WIDTH, startW + ev.clientX - startX);
			const height = Math.max(MIN_HEIGHT, startH + ev.clientY - startY);
			elmnt.style.width = `${width}px`;
			elmnt.style.height = `${height}px`;
		};

		const onUp = () => {
			document.removeEventListener('mousemove', onMove);
			document.removeEventListener('mouseup', onUp);
			if (onEnd) onEnd(elmnt.offsetWidth, elmnt.offsetHeight);
		};

		document.addEventListener('mousemove', onMove);
		document.addEventListener('mouseup', onUp);
	};

	handle.addEventListener('mousedown', onMouseDown);
	return () => handle.removeEventListener('mousedown', onMouseDown);
};

export default resizeElement;
