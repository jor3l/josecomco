declare global {
	interface Window {
		JOSECOMCO_CONFIG?: { avatarUrl?: string };
	}
}

// Only an absolute http(s) URL is accepted, so a typo can't point the frame at a relative path or a script URL.
const parseAvatarUrl = (value: unknown): URL | null => {
	if (typeof value !== 'string' || !value.trim()) return null;
	try {
		const url = new URL(value.trim());
		return url.protocol === 'https:' || url.protocol === 'http:' ? url : null;
	} catch {
		return null;
	}
};

export const avatarUrl = parseAvatarUrl(window.JOSECOMCO_CONFIG?.avatarUrl);

export type View = 'avatar' | 'classic';

export const currentView = (): View => {
	const requested = new URLSearchParams(window.location.search).get('view');
	if (requested === 'classic' || !avatarUrl) return 'classic';
	return 'avatar';
};

export const CLASSIC_PATH = '/?view=classic';
export const CV_PATH = '/cv';
export const AVATAR_PATH = '/';
