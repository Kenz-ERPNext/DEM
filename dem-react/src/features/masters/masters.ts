// Every DocType page, in menu order, and lookups by key or DocType.

import { client } from "./defs/client";
import { company } from "./defs/company";
import { document } from "./defs/document";
import { documentType } from "./defs/documentType";
import { employee } from "./defs/employee";
import { entity } from "./defs/entity";
import { profession } from "./defs/profession";
import { vehicle } from "./defs/vehicle";
import type { MasterDef } from "./types";

export const MASTERS: MasterDef[] = [
	client,
	company,
	entity,
	document,
	employee,
	vehicle,
	documentType,
	profession,
];

export const masterByDoctype = (doctype: string): MasterDef | undefined =>
	MASTERS.find((m) => m.doctype === doctype);

/** Link to a record's edit drawer, e.g. /dem/employees?edit=EMP-00003. */
export const recordPath = (doctype: string, name: string): string | undefined => {
	const master = masterByDoctype(doctype);
	return master ? `${master.path}?edit=${encodeURIComponent(name)}` : undefined;
};
