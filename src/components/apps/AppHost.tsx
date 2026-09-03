import { ROOT_FOLDERS } from '../../data/filesystem';
import type { WindowInstance } from '../../types/desktop';
import { appComponent } from './DialogApps';
import ExplorerApp from './ExplorerApp';
import InboxApp from './InboxApp';
import InternetExplorer from './InternetExplorer';
import WordPadApp from './WordPadApp';

type AppHostProps = {
	windowItem: WindowInstance;
};

const AppHost = ({ windowItem }: AppHostProps) => {
	const { id, appId } = windowItem;

	if (appId === 'wordpad') return <WordPadApp windowId={id} />;
	if (appId === 'internet') return <InternetExplorer windowId={id} />;
	if (appId === 'inbox') return <InboxApp windowId={id} />;
	if (appId === 'myComputer') {
		return <ExplorerApp windowId={id} rootFolderId={ROOT_FOLDERS.myComputer} canDelete />;
	}
	if (appId === 'recycleBin') {
		return (
			<ExplorerApp
				windowId={id}
				rootFolderId={ROOT_FOLDERS.recycleBin}
				emptyMessage='Recycle Bin is empty.'
				canDelete={false}
				canRestore
				canEmpty
			/>
		);
	}
	if (appId === 'briefcase') {
		return (
			<ExplorerApp
				windowId={id}
				rootFolderId={ROOT_FOLDERS.briefcase}
				updateAction={() => 'All files are up to date with the desktop.'}
			/>
		);
	}
	if (appId === 'network') {
		return <ExplorerApp windowId={id} rootFolderId={ROOT_FOLDERS.network} canDelete={false} />;
	}

	const Dialog = appComponent(appId);
	if (Dialog) return <Dialog windowId={id} />;
	return null;
};

export default AppHost;
