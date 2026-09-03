import Glyph from '../icons/Glyph';
import type { FsItem, ViewMode } from '../../types/desktop';

type ExplorerViewProps = {
	items: FsItem[];
	viewMode: ViewMode;
	selectedIds: Set<string>;
	onSelect: (id: string) => void;
	onOpen: (item: FsItem) => void;
	emptyMessage?: string;
};

const ExplorerView = ({ items, viewMode, selectedIds, onSelect, onOpen, emptyMessage }: ExplorerViewProps) => {
	if (items.length === 0) {
		return <div className='explorer-empty'>{emptyMessage || 'This folder is empty.'}</div>;
	}

	if (viewMode === 'details' || viewMode === 'list') {
		return (
			<table className='explorer-table'>
				<thead>
					<tr>
						<th>Name</th>
						<th>Type</th>
						<th>Size</th>
					</tr>
				</thead>
				<tbody>
					{items.map((item) => {
						const selected = selectedIds.has(item.id);
						return (
							<tr
								key={item.id}
								className={selected ? 'selected' : undefined}
								onClick={() => onSelect(item.id)}
								onDoubleClick={() => onOpen(item)}
							>
								<td>
									<span className='explorer-row-name'>
										<Glyph name={item.glyph} size={16} />
										{item.name}
									</span>
								</td>
								<td>{item.typeLabel}</td>
								<td>{item.sizeLabel || ''}</td>
							</tr>
						);
					})}
				</tbody>
			</table>
		);
	}

	const size = viewMode === 'small' ? 20 : 32;
	return (
		<ul className={viewMode === 'small' ? 'explorer-icons small' : 'explorer-icons'}>
			{items.map((item) => {
				const selected = selectedIds.has(item.id);
				return (
					<li
						key={item.id}
						className={selected ? 'selected' : undefined}
						onClick={() => onSelect(item.id)}
						onDoubleClick={() => onOpen(item)}
					>
						<Glyph name={item.glyph} size={size} />
						<span>{item.name}</span>
					</li>
				);
			})}
		</ul>
	);
};

export default ExplorerView;
