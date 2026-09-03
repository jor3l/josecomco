export const APP_IDS = [
	'recycleBin',
	'internet',
	'briefcase',
	'network',
	'inbox',
	'myComputer',
	'wordpad',
	'run',
	'shutdown',
	'help',
	'properties',
	'about',
	'find',
	'compose',
] as const;

export type AppId = (typeof APP_IDS)[number];

export type WindowPayload = {
	folderId?: string;
	itemId?: string;
	aboutTitle?: string;
	aboutBody?: string;
	helpTitle?: string;
	helpBody?: string;
};

export type WindowInstance = {
	id: string;
	appId: AppId;
	title: string;
	icon: string;
	x: number;
	y: number;
	width: number;
	height: number;
	minimized: boolean;
	maximized: boolean;
	zIndex: number;
	payload?: WindowPayload;
};

export type ViewMode = 'large' | 'small' | 'list' | 'details';

export type MenuCommand = {
	id: string;
	label: string;
	shortcut?: string;
	disabled?: boolean;
	checked?: boolean;
	separator?: boolean;
	onClick?: () => void;
};

export type MenuDefinition = {
	id: string;
	label: string;
	accessKey: string;
	items: MenuCommand[];
};

export type FsKind = 'drive' | 'folder' | 'file' | 'computer' | 'control';

export type FsItem = {
	id: string;
	name: string;
	kind: FsKind;
	parentId: string;
	glyph: GlyphName;
	sizeLabel?: string;
	typeLabel: string;
	opens?: AppId;
	originalParentId?: string;
};

export type GlyphName =
	| 'folder'
	| 'drive'
	| 'floppy'
	| 'cd'
	| 'computer'
	| 'file'
	| 'text'
	| 'mail'
	| 'network'
	| 'recycle'
	| 'control'
	| 'globe'
	| 'briefcase';

export type MailFolderId = 'inbox' | 'outbox' | 'sent' | 'deleted' | 'drafts';

export type MailMessage = {
	id: string;
	folder: MailFolderId;
	from: string;
	to: string;
	subject: string;
	date: string;
	body: string;
	unread: boolean;
};

export type Experience = {
	company: string;
	role: string;
	period: string;
	location: string;
	logoUrl: string;
	description: string[];
};
