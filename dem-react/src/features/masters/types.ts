// How a DocType page is described. One MasterDef gives a list page, an add/edit drawer and
// the search; adding a page = adding a definition in defs/ and listing it in masters.ts.

type FieldType =
	| "text"
	| "email"
	| "select"
	| "link"
	| "date"
	| "check"
	| "attach"
	/** A Table field of files (rows with one Attach field, `file`). */
	| "attachments";

export interface FieldDef {
	name: string;
	/** The titled card of the form this field is in (neighbouring fields share one). */
	section?: string;
	label: string;
	type: FieldType;
	required?: boolean;
	/** select: the choices. */
	options?: string[];
	/** link: the DocType chosen from. */
	doctype?: string;
	/** link: a server search method (e.g. "dem.api.document_type_query"). */
	query?: string;
	/** link: extra filters for that search, from what the form knows. */
	queryFilters?: (ctx: FormContext) => Record<string, unknown>;
	/** link: offer "Create <typed text>" when nothing matches; the value is the field of the
	 *  linked DocType that takes the text (e.g. "profession_name"). */
	creatable?: string;
	/** Cannot change after the record exists (it is the record's name). */
	lockOnEdit?: boolean;
	/** The whole row instead of half. */
	wide?: boolean;
	defaultValue?: unknown;
	help?: string;
}

export interface FormContext {
	values: Record<string, unknown>;
	/** Country of the chosen entity (documents are limited to types of that country). */
	entityCountry?: string;
}

export type CellKind = "text" | "date" | "status" | "days" | "tag" | "check";

interface ColumnDef {
	field: string;
	title: string;
	kind?: CellKind;
	width?: number;
	/** The first column is bold and opens the record. */
}

export interface MasterDef {
	key: string;
	doctype: string;
	/** Menu and page title ("Clients"), and one record ("Client"). */
	title: string;
	single: string;
	/** Full site path ("/dem/clients"). */
	path: string;
	group: "Organisation" | "Expiry tracking" | "Setup";
	columns: ColumnDef[];
	/** Fields the search box looks in. */
	search: string[];
	fields: FieldDef[];
	/** Records with an expiry status get the status chips. */
	hasStatus?: boolean;
	/** Records belong to a company: show the company filter. */
	companyFilter?: boolean;
}
