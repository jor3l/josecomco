let next = 0;

export const createId = (prefix: string): string => {
	next += 1;
	return `${prefix}-${next}`;
};
