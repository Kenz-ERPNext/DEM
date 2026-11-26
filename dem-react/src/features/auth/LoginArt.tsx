// The illustration beside the login form (a team at the dashboard) with the headline.

import { LOGIN_ART } from "@/lib/brand";
import { tokens } from "@/theme/tokens";

export default function LoginArt() {
	return (
		<div
			className="dem-fade"
			style={{
				position: "relative",
				overflow: "hidden",
				borderRadius: tokens.radius.xl + 14,
				background: tokens.color.accentBg,
				boxShadow: tokens.motion.shadow,
				aspectRatio: "760 / 700",
			}}
		>
			<img
				src={LOGIN_ART}
				alt=""
				style={{ display: "block", width: "100%", height: "100%" }}
			/>
			<div style={{ position: "absolute", top: "4%", left: "5%", maxWidth: "72%" }}>
				<div
					style={{
						color: tokens.color.primary,
						fontWeight: 700,
						letterSpacing: 2,
						fontSize: tokens.font.size.sm,
					}}
				>
					DOCUMENT EXPIRY MANAGEMENT
				</div>
				<h2
					style={{
						margin: "8px 0",
						fontFamily: tokens.font.display,
						fontSize: "clamp(20px, 2.5vw, 36px)",
						color: tokens.color.primaryDark,
					}}
				>
					Renewed on time.
				</h2>
				<div style={{ color: tokens.color.textMuted }}>
					Licences, Iqamas and vehicle papers for every company and branch.
				</div>
			</div>
		</div>
	);
}
