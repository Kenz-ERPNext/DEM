// Uploads one file to Frappe (/api/method/upload_file) and returns its url. Files are private:
// only logged-in users with access to the record can open them.

import { errorMessage, FrappeError, type FrappeBody } from "./frappe";

export async function uploadFile(file: File): Promise<string> {
	const body = new FormData();
	body.append("file", file, file.name);
	body.append("is_private", "1");
	const res = await fetch("/api/method/upload_file", {
		method: "POST",
		headers: { Accept: "application/json", "X-Frappe-CSRF-Token": window.csrf_token ?? "" },
		body,
		credentials: "same-origin",
	});
	const data: FrappeBody = await res.json().catch(() => ({}));
	if (!res.ok) throw new FrappeError(errorMessage(data, res.statusText), res.status);
	return (data.message as { file_url: string }).file_url;
}
