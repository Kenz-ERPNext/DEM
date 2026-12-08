// The soft background field behind every page: three slow, blurred orbs (glass.css).

export default function AppBackground() {
	return (
		<div className="dem-bg" aria-hidden="true">
			<div className="dem-orb a" />
			<div className="dem-orb b" />
			<div className="dem-orb c" />
		</div>
	);
}
