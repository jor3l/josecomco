import AppHost from '../components/apps/AppHost';
import DesktopIcons from '../components/desktop/DesktopIcons';
import Taskbar from '../components/desktop/Taskbar';
import { useDesktop } from '../context/DesktopContext';
import './desktop.css';

const DesktopView = () => {
	const { windows, setStartOpen, setSelectedDesktopIcon, power, restart } = useDesktop();

	if (power === 'off') {
		return (
			<div className='safe-to-off' onClick={restart}>
				<p>It is now safe to turn off your computer.</p>
				<p className='safe-hint'>Click to restart JoseOS.</p>
			</div>
		);
	}

	return (
		<div
			className='wrapper'
			onMouseDown={() => {
				setStartOpen(false);
				setSelectedDesktopIcon(null);
			}}
		>
			<div className='desktop'>
				<DesktopIcons />
				{windows.map((windowItem) => (
					<AppHost key={windowItem.id} windowItem={windowItem} />
				))}
				<Taskbar />
			</div>
		</div>
	);
};

export default DesktopView;
