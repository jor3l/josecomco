import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import { APP_META } from '../data/apps';
import { desktopIconImages } from '../data/iconImages';
import { initialFileSystem } from '../data/filesystem';
import { initialMail } from '../data/mail';
import { createId } from '../utils/ids';
import { isMobileViewport } from '../utils/viewport';
import type {
	AppId,
	FsItem,
	MailFolderId,
	MailMessage,
	WindowInstance,
	WindowPayload,
} from '../types/desktop';

const createInitialWordpad = (): WindowInstance => ({
	id: 'wordpad-initial',
	appId: 'wordpad',
	title: APP_META.wordpad.title,
	icon: desktopIconImages.portfolio,
	x: 48,
	y: 28,
	width: APP_META.wordpad.width,
	height: APP_META.wordpad.height,
	minimized: false,
	maximized: isMobileViewport(),
	zIndex: 20,
});

type DesktopContextValue = {
	windows: WindowInstance[];
	focusedId: string | null;
	openApp: (appId: AppId, payload?: WindowPayload) => string;
	closeWindow: (id: string) => void;
	focusWindow: (id: string) => void;
	minimizeWindow: (id: string) => void;
	toggleMaximize: (id: string) => void;
	updateWindowBounds: (id: string, x: number, y: number) => void;
	resizeWindow: (id: string, width: number, height: number) => void;
	updateWindowTitle: (id: string, title: string) => void;
	startOpen: boolean;
	setStartOpen: (open: boolean) => void;
	selectedDesktopIcon: string | null;
	setSelectedDesktopIcon: (id: string | null) => void;
	files: FsItem[];
	itemsIn: (folderId: string) => FsItem[];
	itemById: (id: string) => FsItem | undefined;
	deleteItems: (ids: Set<string>) => void;
	restoreItems: (ids: Set<string>) => void;
	emptyRecycleBin: () => void;
	mail: MailMessage[];
	moveMail: (id: string, folder: MailFolderId) => void;
	markMailRead: (id: string) => void;
	sendMail: (message: Omit<MailMessage, 'id' | 'unread' | 'folder' | 'date'>) => void;
	power: 'on' | 'off';
	restart: () => void;
	shutdown: () => void;
};

const DesktopContext = createContext<DesktopContextValue | null>(null);

type DesktopProviderProps = {
	children: ReactNode;
	onRestart: () => void;
};

export const DesktopProvider = ({ children, onRestart }: DesktopProviderProps) => {
	const [windows, setWindows] = useState<WindowInstance[]>(() => [createInitialWordpad()]);
	const [focusedId, setFocusedId] = useState<string | null>('wordpad-initial');
	const [zCounter, setZCounter] = useState(20);
	const [startOpen, setStartOpen] = useState(false);
	const [selectedDesktopIcon, setSelectedDesktopIcon] = useState<string | null>(null);
	const [files, setFiles] = useState<FsItem[]>(initialFileSystem);
	const [mail, setMail] = useState<MailMessage[]>(initialMail);
	const [power, setPower] = useState<'on' | 'off'>('on');

	const nextZ = () => {
		const value = zCounter + 1;
		setZCounter(value);
		return value;
	};

	const focusWindow = (id: string) => {
		const zIndex = nextZ();
		setFocusedId(id);
		setStartOpen(false);
		setWindows((current) =>
			current.map((windowItem) => {
				if (windowItem.id !== id) return windowItem;
				return { ...windowItem, minimized: false, zIndex };
			}),
		);
	};

	const openApp = (appId: AppId, payload?: WindowPayload): string => {
		const meta = APP_META[appId];
		const existing = windows.find((windowItem) => windowItem.appId === appId && meta.singleton);
		if (existing) {
			focusWindow(existing.id);
			if (payload) {
				setWindows((current) =>
					current.map((windowItem) => {
						if (windowItem.id !== existing.id) return windowItem;
						return { ...windowItem, payload: { ...windowItem.payload, ...payload } };
					}),
				);
			}
			return existing.id;
		}

		const id = createId(appId);
		const offset = (windows.length % 8) * 24;
		const instance: WindowInstance = {
			id,
			appId,
			title: payload?.aboutTitle || payload?.helpTitle || meta.title,
			icon: meta.icon,
			x: 48 + offset,
			y: 36 + offset,
			width: meta.width,
			height: meta.height,
			minimized: false,
			maximized: appId === 'wordpad' && isMobileViewport(),
			zIndex: nextZ(),
			payload,
		};
		setWindows((current) => [...current, instance]);
		setFocusedId(id);
		setStartOpen(false);
		return id;
	};

	const closeWindow = (id: string) => {
		setWindows((current) => current.filter((windowItem) => windowItem.id !== id));
		setFocusedId((current) => (current === id ? null : current));
	};

	const minimizeWindow = (id: string) => {
		setWindows((current) =>
			current.map((windowItem) => {
				if (windowItem.id !== id) return windowItem;
				return { ...windowItem, minimized: true };
			}),
		);
		setFocusedId((current) => (current === id ? null : current));
	};

	const toggleMaximize = (id: string) => {
		setWindows((current) =>
			current.map((windowItem) => {
				if (windowItem.id !== id) return windowItem;
				return { ...windowItem, maximized: !windowItem.maximized, minimized: false };
			}),
		);
		focusWindow(id);
	};

	const updateWindowBounds = (id: string, x: number, y: number) => {
		setWindows((current) =>
			current.map((windowItem) => {
				if (windowItem.id !== id) return windowItem;
				return { ...windowItem, x, y };
			}),
		);
	};

	const resizeWindow = (id: string, width: number, height: number) => {
		setWindows((current) =>
			current.map((windowItem) => {
				if (windowItem.id !== id) return windowItem;
				return { ...windowItem, width, height };
			}),
		);
	};

	const updateWindowTitle = (id: string, title: string) => {
		setWindows((current) => {
			const match = current.find((windowItem) => windowItem.id === id);
			if (!match || match.title === title) return current;
			return current.map((windowItem) => {
				if (windowItem.id !== id) return windowItem;
				return { ...windowItem, title };
			});
		});
	};

	const itemsIn = (folderId: string) => files.filter((item) => item.parentId === folderId);

	const itemById = (id: string) => files.find((item) => item.id === id);

	const deleteItems = (ids: Set<string>) => {
		setFiles((current) =>
			current.map((item) => {
				if (!ids.has(item.id)) return item;
				return { ...item, originalParentId: item.parentId, parentId: 'recycle-bin' };
			}),
		);
	};

	const restoreItems = (ids: Set<string>) => {
		setFiles((current) =>
			current.map((item) => {
				if (!ids.has(item.id)) return item;
				return { ...item, parentId: item.originalParentId || 'my-documents', originalParentId: undefined };
			}),
		);
	};

	const emptyRecycleBin = () => {
		setFiles((current) => current.filter((item) => item.parentId !== 'recycle-bin'));
	};

	const moveMail = (id: string, folder: MailFolderId) => {
		setMail((current) =>
			current.map((message) => {
				if (message.id !== id) return message;
				return { ...message, folder, unread: false };
			}),
		);
	};

	const markMailRead = (id: string) => {
		setMail((current) =>
			current.map((message) => {
				if (message.id !== id) return message;
				return { ...message, unread: false };
			}),
		);
	};

	const sendMail = (message: Omit<MailMessage, 'id' | 'unread' | 'folder' | 'date'>) => {
		const next: MailMessage = {
			...message,
			id: createId('mail'),
			folder: 'sent',
			unread: false,
			date: new Date().toLocaleDateString('en-US'),
		};
		setMail((current) => [next, ...current]);
	};

	const restart = () => {
		onRestart();
	};

	const shutdown = () => {
		setPower('off');
		setWindows([]);
		setStartOpen(false);
	};

	const value: DesktopContextValue = {
		windows,
		focusedId,
		openApp,
		closeWindow,
		focusWindow,
		minimizeWindow,
		toggleMaximize,
		updateWindowBounds,
		resizeWindow,
		updateWindowTitle,
		startOpen,
		setStartOpen,
		selectedDesktopIcon,
		setSelectedDesktopIcon,
		files,
		itemsIn,
		itemById,
		deleteItems,
		restoreItems,
		emptyRecycleBin,
		mail,
		moveMail,
		markMailRead,
		sendMail,
		power,
		restart,
		shutdown,
	};

	return <DesktopContext.Provider value={value}>{children}</DesktopContext.Provider>;
};

export const useDesktop = (): DesktopContextValue => {
	const context = useContext(DesktopContext);
	if (!context) {
		throw new Error('useDesktop must be used inside DesktopProvider');
	}
	return context;
};
