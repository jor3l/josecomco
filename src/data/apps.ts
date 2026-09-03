import { desktopIconImages } from './iconImages';
import type { AppId } from '../types/desktop';

export type AppMeta = {
	title: string;
	icon: string;
	width: number;
	height: number;
	singleton: boolean;
};

export const APP_META: Record<AppId, AppMeta> = {
	recycleBin: {
		title: 'Recycle Bin',
		icon: desktopIconImages.recycleBin,
		width: 560,
		height: 400,
		singleton: true,
	},
	internet: {
		title: 'Internet Explorer',
		icon: desktopIconImages.internet,
		width: 740,
		height: 520,
		singleton: true,
	},
	briefcase: {
		title: 'My Briefcase',
		icon: desktopIconImages.briefcase,
		width: 560,
		height: 400,
		singleton: true,
	},
	network: {
		title: 'Network Neighborhood',
		icon: desktopIconImages.network,
		width: 560,
		height: 400,
		singleton: true,
	},
	inbox: {
		title: 'Inbox - Microsoft Exchange',
		icon: desktopIconImages.inbox,
		width: 720,
		height: 480,
		singleton: true,
	},
	myComputer: {
		title: 'My Computer',
		icon: desktopIconImages.myComputer,
		width: 560,
		height: 400,
		singleton: true,
	},
	wordpad: {
		title: 'portfolio.rtf - WordPad',
		icon: desktopIconImages.portfolio,
		width: 960,
		height: 620,
		singleton: true,
	},
	run: {
		title: 'Run',
		icon: desktopIconImages.myComputer,
		width: 380,
		height: 180,
		singleton: true,
	},
	shutdown: {
		title: 'Shut Down Windows',
		icon: desktopIconImages.myComputer,
		width: 400,
		height: 200,
		singleton: true,
	},
	help: {
		title: 'Windows Help',
		icon: desktopIconImages.portfolio,
		width: 420,
		height: 280,
		singleton: false,
	},
	properties: {
		title: 'Properties',
		icon: desktopIconImages.myComputer,
		width: 360,
		height: 280,
		singleton: false,
	},
	about: {
		title: 'About',
		icon: desktopIconImages.portfolio,
		width: 380,
		height: 240,
		singleton: false,
	},
	find: {
		title: 'Find',
		icon: desktopIconImages.portfolio,
		width: 360,
		height: 180,
		singleton: true,
	},
	compose: {
		title: 'New Message',
		icon: desktopIconImages.inbox,
		width: 480,
		height: 360,
		singleton: false,
	},
};

export const DESKTOP_ICONS: { id: AppId; label: string; icon: string }[] = [
	{ id: 'recycleBin', label: 'Recycle Bin', icon: desktopIconImages.recycleBin },
	{ id: 'internet', label: 'The Internet', icon: desktopIconImages.internet },
	{ id: 'briefcase', label: 'My Briefcase', icon: desktopIconImages.briefcase },
	{ id: 'network', label: 'Network', icon: desktopIconImages.network },
	{ id: 'inbox', label: 'Inbox', icon: desktopIconImages.inbox },
	{ id: 'myComputer', label: 'Mi PC', icon: desktopIconImages.myComputer },
	{ id: 'wordpad', label: 'portfolio.rtf', icon: desktopIconImages.portfolio },
];

export const RUN_ALIASES: Record<string, AppId> = {
	explorer: 'myComputer',
	'my computer': 'myComputer',
	iexplore: 'internet',
	'iexplore.exe': 'internet',
	'internet explorer': 'internet',
	wordpad: 'wordpad',
	'wordpad.exe': 'wordpad',
	'portfolio.rtf': 'wordpad',
	inbox: 'inbox',
	outlook: 'inbox',
	recycle: 'recycleBin',
	briefcase: 'briefcase',
	network: 'network',
};
