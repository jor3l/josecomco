import type { ReactElement, ReactNode } from 'react';

type TypeProps = {
	speed?: number;
	delay?: number;
	onComplete?: (() => void) | null;
	children: ReactNode;
};

export default function Type(props: TypeProps): ReactElement;
