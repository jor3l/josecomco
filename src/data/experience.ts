import type { Experience } from '../types/desktop';

const experience: Experience[] = [
	{
		company: 'Consensus',
		role: 'Team Lead',
		period: 'Aug 2024 – Present',
		location: 'Toronto, Canada',
		logoUrl: '/consensus.jpeg',
		description: [
			'Following Consensus’s acquisition of ReachSuite, I led cross-functional engineering initiatives across operations, product, and platform teams to unify core architecture and align roadmap execution.',
			'Designed scalable backend solutions and system integrations to merge product offerings into a comprehensive platform experience.',
			'Built modern CI/CD pipelines and automated testing strategies to elevate code quality, maintain platform reliability, and speed up cross-team deployment workflows.',
			'Used AI-assisted tools and workflows to streamline developer experience, accelerate feature delivery, and improve communication during platform unification.',
		],
	},
	{
		company: 'ReachSuite.io',
		role: 'Founding Engineer',
		period: 'Dec 2023 – Aug 2024',
		location: 'United States (remote)',
		logoUrl: '/reachsuite.jpeg',
		description: [
			'Joined as one of the first engineers to scale the platform architecture for a rapidly growing customer base.',
			'Led the full-stack redesign of the entire application, including the browser extension and backend infrastructure, focusing on low-latency response times.',
			'Built a custom simulation system for web applications from the ground up.',
			'Streamlined developer tooling and refactored legacy code to improve system stability and maintainability.',
		],
	},
	{
		company: 'Skillshare.com',
		role: 'Staff Engineer',
		period: 'Sep 2021 – Nov 2023',
		location: 'United States (remote)',
		logoUrl: '/skillshare.png',
		description: [
			'Architected scalable backend solutions, Node/TypeScript microservices, and serverless infrastructure to support complex enterprise workflows.',
			'Championed cross-functional collaboration with product, operations, and platform engineering teams to streamline system integrations and optimize internal cloud tools.',
			'Designed and implemented automated testing frameworks and enhanced CI/CD delivery pipelines, boosting deployment stability and operational efficiency across distributed services.',
		],
	},
	{
		company: 'Bunch AI',
		role: 'Backend Developer',
		period: 'Feb 2021 – Jul 2021',
		location: 'Berlin (remote)',
		logoUrl: '/bunch.png',
		description: [
			'Upgraded backend infrastructure for an AI-enhanced virtual coaching mobile application.',
			'Engineered Node.js and TypeScript services within a microservices and serverless architecture.',
			'Implemented performance fixes and backend optimizations that yielded faster response times and a better user experience.',
		],
	},
	{
		company: 'Instructure',
		role: 'Full-stack Developer',
		period: 'Jun 2018 – Jan 2021',
		location: 'Colombia / United States (remote)',
		logoUrl: '/bairesdev.png',
		description: [
			'Built UI features using React and Instructure Design components, and optimized search performance with Elasticsearch on the Commons platform.',
			'Transitioned to the Professional Services team, building custom Canvas reporting tools with Ruby on Rails, React, and PostgreSQL deployed on AWS.',
		],
	},
	{
		company: 'Domicilios.com',
		role: 'Full-stack Developer',
		period: 'Feb 2012 – Dec 2017',
		location: 'Bogotá, Colombia',
		logoUrl: '/domicilios.png',
		description: [
			'Scaled core operations as the company grew from a local coupon provider into Colombia’s leading online food delivery platform.',
			'Designed and built an in-house call center and order dispatch system to handle company-wide logistics.',
			'Following the acquisition by DeliveryHero, led the frontend development of a new web application built on React and Node.js.',
		],
	},
	{
		company: 'PideFarma.com',
		role: 'Full-stack Developer',
		period: 'Apr 2013 – Apr 2014',
		location: 'Bogotá, Colombia',
		logoUrl: '/pidefarma.png',
		description: [
			'Built core e-commerce features and front-end tools to streamline inventory management and online store operations.',
			'Overhauled UI/UX design patterns by transitioning the frontend framework to Bootstrap.',
		],
	},
	{
		company: 'MDS Digital',
		role: 'Freelance Developer',
		period: 'Dec 2012 – Aug 2014',
		location: 'Remote',
		logoUrl: '/mds.png',
		description: [
			'Developed responsive web applications backed by Drupal.',
			'Built a cross-platform mobile app using Apache Cordova for a major pharmaceutical company in Colombia.',
		],
	},
	{
		company: 'VerdeMedia',
		role: 'Tech Lead',
		period: 'Sep 2012 – Apr 2013',
		location: 'Remote',
		logoUrl: '/placeholder-logo.png',
		description: [
			'Designed a finite state machine system to interface hardware recycling machines with a cloud database and sensors.',
			'Engineered item-verification algorithms using product databases to validate recycled materials and award reward points accurately.',
		],
	},
];

export default experience;
