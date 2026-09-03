import { useState } from 'react';
import './App.css';
import './animation.scss';
import { DesktopProvider } from './context/DesktopContext';
import Boot from './views/boot';
import DesktopView from './views/DesktopView';

const initialStep = () => {
	if (!localStorage.startup) return 0;
	return parseInt(localStorage.startup, 10);
};

function App() {
	const [step, setStep] = useState(initialStep);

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
		</div>
	);
}

export default App;
