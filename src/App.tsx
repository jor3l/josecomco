import { useState } from 'react';
import './App.css';
import './animation.scss';
import { avatarUrl, currentView } from './config';
import { DesktopProvider } from './context/DesktopContext';
import AvatarMonitor from './views/AvatarMonitor';
import Boot from './views/boot';
import DesktopView from './views/DesktopView';

const initialStep = () => {
	if (!localStorage.startup) return 0;
	return parseInt(localStorage.startup, 10);
};

const maintenanceRequested = () => new URLSearchParams(window.location.search).get('notice') === 'maintenance';

const Classic = () => {
	const [step, setStep] = useState(initialStep);
	const [notice, setNotice] = useState(maintenanceRequested);

	return (
		<div className='monitor'>
			<section className='screen'>
				<div className='content on'>
					{step === 0 && (
						<Boot
							onComplete={() => {
								setStep(1);
								localStorage.setItem('startup', '1');
							}}
						/>
					)}
					{step === 1 && (
						<DesktopProvider
							onRestart={() => {
								localStorage.removeItem('startup');
								setStep(0);
							}}
						>
							<DesktopView />
						</DesktopProvider>
					)}
				</div>
			</section>
			{notice && (
				<div className='maintenance-notice' role='status'>
					<p>JoseAI is offline for maintenance, so here is the classic site.</p>
					<button type='button' aria-label='Dismiss' onClick={() => setNotice(false)}>
						×
					</button>
				</div>
			)}
		</div>
	);
};

function App() {
	if (currentView() === 'avatar' && avatarUrl) return <AvatarMonitor url={avatarUrl} />;
	return <Classic />;
}

export default App;
