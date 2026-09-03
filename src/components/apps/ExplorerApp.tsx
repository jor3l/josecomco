import { useState } from 'react';
import { useDesktop } from '../../context/DesktopContext';
import type { FsItem, MenuDefinition, ViewMode } from '../../types/desktop';
import ExplorerView from '../window/ExplorerView';
import Window from '../window/Window';

type ExplorerAppProps = {
	windowId: string;
	rootFolderId: string;
	emptyMessage?: string;
	canDelete?: boolean;
	canRestore?: boolean;
	canEmpty?: boolean;
	updateAction?: () => string;
};

const folderTitle = (item: FsItem | undefined, fallback: string) => item?.name || fallback;

const ExplorerApp = ({
	windowId,
	rootFolderId,
	emptyMessage,
	canDelete = true,
	canRestore = false,
	canEmpty = false,
	updateAction,
}: ExplorerAppProps) => {
	const { itemsIn, itemById, openApp, closeWindow, deleteItems, restoreItems, emptyRecycleBin, windows } =
		useDesktop();
	const windowState = windows.find((item) => item.id === windowId);
	const [folderId, setFolderId] = useState(windowState?.payload?.folderId || rootFolderId);
	const [viewMode, setViewMode] = useState<ViewMode>('large');
	const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
	const [status, setStatus] = useState('');

	const items = itemsIn(folderId);
	const current = itemById(folderId);
	const selected = items.filter((item) => selectedIds.has(item.id));
	const canGoUp = folderId !== rootFolderId && Boolean(current?.parentId);

	const openItem = (item: FsItem) => {
		if (item.opens) {
			openApp(item.opens);
			return;
		}
		if (item.kind === 'file' || item.kind === 'control') {
			openApp('properties', { itemId: item.id, aboutTitle: `${item.name} Properties` });
			return;
		}
		setFolderId(item.id);
		setSelectedIds(new Set());
	};

	const selectOne = (id: string) => {
		setSelectedIds(new Set([id]));
	};

	const confirmDelete = () => {
		if (selected.length === 0) return;
		deleteItems(selectedIds);
		setSelectedIds(new Set());
		setStatus(`${selected.length} item(s) moved to the Recycle Bin.`);
	};

	const menus: MenuDefinition[] = [
		{
			id: 'file',
			label: 'File',
			accessKey: 'F',
			items: [
				{
					id: 'open',
					label: 'Open',
					disabled: selected.length !== 1,
					onClick: () => {
						if (selected[0]) openItem(selected[0]);
					},
				},
				{
					id: 'restore',
					label: 'Restore',
					disabled: !canRestore || selected.length === 0,
					onClick: () => {
						restoreItems(selectedIds);
						setSelectedIds(new Set());
						setStatus('Selected items were restored.');
					},
				},
				{
					id: 'delete',
					label: 'Delete',
					disabled: !canDelete || selected.length === 0,
					onClick: confirmDelete,
				},
				{
					id: 'empty',
					label: 'Empty Recycle Bin',
					disabled: !canEmpty || items.length === 0,
					onClick: () => {
						emptyRecycleBin();
						setSelectedIds(new Set());
						setStatus('Recycle Bin is empty.');
					},
				},
				{
					id: 'update',
					label: 'Update All',
					disabled: !updateAction,
					onClick: () => {
						if (updateAction) setStatus(updateAction());
					},
				},
				{ id: 'sep-file', label: '', separator: true },
				{
					id: 'properties',
					label: 'Properties',
					disabled: selected.length !== 1,
					onClick: () => {
						if (selected[0]) {
							openApp('properties', { itemId: selected[0].id, aboutTitle: `${selected[0].name} Properties` });
						}
					},
				},
				{
					id: 'close',
					label: 'Close',
					onClick: () => closeWindow(windowId),
				},
			],
		},
		{
			id: 'edit',
			label: 'Edit',
			accessKey: 'E',
			items: [
				{
					id: 'select-all',
					label: 'Select All',
					shortcut: 'Ctrl+A',
					onClick: () => {
						const next = new Set<string>();
						for (const item of items) {
							next.add(item.id);
						}
						setSelectedIds(next);
					},
				},
				{
					id: 'invert',
					label: 'Invert Selection',
					onClick: () => {
						const next = new Set<string>();
						for (const item of items) {
							if (!selectedIds.has(item.id)) next.add(item.id);
						}
						setSelectedIds(next);
					},
				},
			],
		},
		{
			id: 'view',
			label: 'View',
			accessKey: 'V',
			items: [
				{ id: 'large', label: 'Large Icons', checked: viewMode === 'large', onClick: () => setViewMode('large') },
				{ id: 'small', label: 'Small Icons', checked: viewMode === 'small', onClick: () => setViewMode('small') },
				{ id: 'list', label: 'List', checked: viewMode === 'list', onClick: () => setViewMode('list') },
				{ id: 'details', label: 'Details', checked: viewMode === 'details', onClick: () => setViewMode('details') },
				{ id: 'sep-view', label: '', separator: true },
				{
					id: 'refresh',
					label: 'Refresh',
					onClick: () => setStatus('Contents refreshed.'),
				},
			],
		},
		{
			id: 'help',
			label: 'Help',
			accessKey: 'H',
			items: [
				{
					id: 'topics',
					label: 'Help Topics',
					onClick: () =>
						openApp('help', {
							helpTitle: 'Windows Explorer Help',
							helpBody: 'Double-click an item to open it. Use File to delete, restore, or view properties.',
						}),
				},
				{
					id: 'about',
					label: 'About Windows',
					onClick: () =>
						openApp('about', {
							aboutTitle: 'About Windows',
							aboutBody: 'JoseOS Explorer\nA Windows 95-style file manager for this desktop.',
						}),
				},
			],
		},
	];

	const title = folderTitle(current, windowState?.title || 'Explorer');

	return (
		<Window
			windowId={windowId}
			menus={menus}
			toolbar={
				<div className='explorer-toolbar'>
					<button type='button' disabled={!canGoUp} onClick={() => current?.parentId && setFolderId(current.parentId)}>
						Up
					</button>
					<span className='explorer-path'>{title}</span>
				</div>
			}
			statusLeft={status || `${items.length} object(s)`}
			statusRight={selected.length ? `${selected.length} selected` : 'My Computer'}
			innerClassName='explorer-inner'
		>
			<ExplorerView
				items={items}
				viewMode={viewMode}
				selectedIds={selectedIds}
				onSelect={selectOne}
				onOpen={openItem}
				emptyMessage={emptyMessage}
			/>
		</Window>
	);
};

export default ExplorerApp;
