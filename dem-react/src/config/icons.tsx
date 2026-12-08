// The menu icon of each page, by its key. Shared by the menu and the add / edit drawers.

import {
	BankOutlined,
	CarOutlined,
	ContainerOutlined,
	FileTextOutlined,
	IdcardOutlined,
	PartitionOutlined,
	SolutionOutlined,
	TeamOutlined,
	UserOutlined,
} from "@ant-design/icons";
import type { ReactNode } from "react";

const ICONS: Record<string, ReactNode> = {
	clients: <UserOutlined />,
	companies: <BankOutlined />,
	entities: <PartitionOutlined />,
	documents: <FileTextOutlined />,
	employees: <TeamOutlined />,
	vehicles: <CarOutlined />,
	"document-types": <ContainerOutlined />,
	professions: <SolutionOutlined />,
};

export const iconFor = (key: string): ReactNode => ICONS[key] ?? <IdcardOutlined />;
