import type { GlyphName } from '../../types/desktop';

type GlyphProps = {
	name: GlyphName;
	size?: number;
};

const PATHS: Record<GlyphName, { fill: string; mark: string }> = {
	folder: { fill: '#f6d459', mark: '#d4a017' },
	drive: { fill: '#c0c0c0', mark: '#6d6e6b' },
	floppy: { fill: '#3a3a8c', mark: '#d0d0d0' },
	cd: { fill: '#9ad0e0', mark: '#f5f5f5' },
	computer: { fill: '#7a7a7a', mark: '#00a0a0' },
	file: { fill: '#ffffff', mark: '#808080' },
	text: { fill: '#ffffff', mark: '#000080' },
	mail: { fill: '#f3e2b0', mark: '#c06020' },
	network: { fill: '#5aa0d0', mark: '#104060' },
	recycle: { fill: '#6aa84f', mark: '#ffffff' },
	control: { fill: '#808080', mark: '#ffff80' },
	globe: { fill: '#3d7ea6', mark: '#b8e986' },
	briefcase: { fill: '#b08040', mark: '#5a3a10' },
};

const Glyph = ({ name, size = 32 }: GlyphProps) => {
	const colors = PATHS[name];
	return (
		<svg width={size} height={size} viewBox='0 0 32 32' aria-hidden='true'>
			<rect x='3' y='6' width='26' height='20' rx='2' fill={colors.fill} stroke='#000' strokeWidth='1' />
			<rect x='8' y='12' width='16' height='8' fill={colors.mark} />
		</svg>
	);
};

export default Glyph;
