type DragHandle = HTMLElement;

const closeDragElement = () => {
	document.onmouseup = null;
	document.onmousemove = null;
};

const dragElement = (
	elmnt: HTMLElement,
	handle?: DragHandle,
	onEnd?: (x: number, y: number) => void,
) => {
	let pos1 = 0;
	let pos2 = 0;
	let pos3 = 0;
	let pos4 = 0;

	const elementDrag = (e: MouseEvent) => {
		e.preventDefault();
		pos1 = pos3 - e.clientX;
		pos2 = pos4 - e.clientY;
		pos3 = e.clientX;
		pos4 = e.clientY;
		elmnt.style.top = `${elmnt.offsetTop - pos2}px`;
		elmnt.style.left = `${elmnt.offsetLeft - pos1}px`;
	};

	const dragMouseDown = (e: MouseEvent) => {
		const target = e.target as HTMLElement;
		if (target.closest('button')) return;
		e.preventDefault();
		pos3 = e.clientX;
		pos4 = e.clientY;
		document.onmouseup = () => {
			closeDragElement();
			if (onEnd) {
				onEnd(elmnt.offsetLeft, elmnt.offsetTop);
			}
		};
		document.onmousemove = elementDrag;
	};

	const dragHandle = handle || elmnt;
	dragHandle.onmousedown = dragMouseDown;
};

export default dragElement;
