// The signed-in user: name and avatar, with Open in ERPNext (System Managers) and Logout.

import { DownOutlined, ExportOutlined, LogoutOutlined } from "@ant-design/icons";
import { useLogout } from "@refinedev/core";
import { Avatar, Dropdown, type MenuProps } from "antd";

import { getBoot } from "@/lib/boot";
import { BRAND_GRADIENT } from "@/lib/brand";
import { initials } from "@/lib/format";
import { tokens } from "@/theme/tokens";

export default function UserMenu() {
	const boot = getBoot();
	const { mutate: logout } = useLogout();
	const name = boot.full_name || boot.user;

	const items: MenuProps["items"] = [
		...(boot.is_admin
			? [
					{
						key: "desk",
						icon: <ExportOutlined />,
						label: <a href="/app/dem">Open in ERPNext</a>,
					},
				]
			: []),
		{
			key: "logout",
			icon: <LogoutOutlined />,
			label: "Log out",
			danger: true,
			onClick: () => logout(),
		},
	];

	return (
		<Dropdown menu={{ items }} trigger={["click"]} placement="bottomRight">
			<button type="button" className="dem-pill-btn" aria-label="User menu">
				<Avatar
					size={30}
					style={{
						background: BRAND_GRADIENT(),
						fontWeight: 600,
						fontSize: tokens.font.size.sm,
					}}
				>
					{initials(name)}
				</Avatar>
				<span style={{ fontWeight: 600 }}>{name}</span>
				<DownOutlined style={{ fontSize: 10, color: tokens.color.textMuted }} />
			</button>
		</Dropdown>
	);
}
