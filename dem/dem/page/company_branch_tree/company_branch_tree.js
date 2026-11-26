frappe.pages["company-branch-tree"].on_page_load = function (wrapper) {
	const page = frappe.ui.make_app_page({
		parent: wrapper,
		title: __("Hierarchy"),
		single_column: true,
	});
	const esc = frappe.utils.escape_html;
	const container = $('<div class="dem-tree"></div>').appendTo(page.body);

	page.set_primary_action(__("Refresh"), load, "refresh");
	load();

	function load() {
		container.html(`<div class="text-muted">${__("Loading...")}</div>`);
		frappe.call({
			method: "dem.api.get_hierarchy",
			callback(r) {
				render(r.message || { clients: [], direct_companies: [] });
			},
		});
	}

	function badge(n) {
		return `<span class="dem-badge">${n}</span>`;
	}
	function toggle($head, $body) {
		$head.on("click", () => {
			$body.slideToggle(150);
			$head.toggleClass("expanded");
		});
	}

	function render(data) {
		container.empty();
		data.clients.forEach((cl) => {
			const $n = node(
				"client",
				"fa-briefcase",
				cl.name,
				cl.companies.length + " " + __("companies"),
				"DEM Client",
				cl.name,
			);
			cl.companies.forEach((c) => $n.body.append(companyNode(c)));
			container.append($n.el);
		});
		if (data.direct_companies.length) {
			const $n = node(
				"client direct",
				"fa-folder-o",
				__("Direct Companies (no client)"),
				data.direct_companies.length + " " + __("companies"),
			);
			data.direct_companies.forEach((c) => $n.body.append(companyNode(c)));
			container.append($n.el);
		}
		if (!data.clients.length && !data.direct_companies.length) {
			container.html(
				`<div class="text-muted">${__("No data yet. Create a Client or Company first.")}</div>`,
			);
		}
	}

	function companyNode(c) {
		const $n = node(
			"company",
			"fa-building",
			c.name,
			c.entities.length + " " + __("entities"),
			"DEM Company",
			c.name,
		);
		c.entities.forEach((e) => $n.body.append(entityNode(e)));
		return $n.el;
	}

	function entityNode(e) {
		const total = e.employees.length + e.vehicles.length + e.documents.length;
		const $n = node(
			"entity " + e.entity_type.toLowerCase(),
			"fa-map-marker",
			`${esc(e.entity_name)} <small class="dem-type">${esc(e.entity_type)} · ${esc(e.country || "")}</small>`,
			total + " " + __("records"),
			"DEM Entity",
			e.name,
			true,
		);
		$n.body.append(
			group("Official Documents", "DEM Official Documents", "document", e.documents),
		);
		$n.body.append(group("Employees", "DEM Employee", "employee", e.employees));
		$n.body.append(group("Vehicles", "DEM Vehicle", "vehicle", e.vehicles));
		return $n.el;
	}

	function group(title, doctype, cls, rows) {
		const $g = $(
			`<li class="dem-group ${cls}"><div class="dem-head">${__(title)} ${badge(rows.length)}</div><ul class="dem-items"></ul></li>`,
		);
		const $items = $g.find(".dem-items");
		if (!rows.length) $items.append(`<li class="dem-empty">${__("None")}</li>`);
		rows.forEach((r) => {
			const color = (window.dem && dem.STATUS_COLOR[r.status]) || "gray";
			const exp = r.expiry_date
				? frappe.datetime.str_to_user(r.expiry_date)
				: __("No expiry");
			const $i =
				$(`<li class="dem-item"><span class="indicator-pill ${color}">${esc(r.status || "-")}</span>
				<span class="dem-item-label">${esc(r.label || r.name)}</span><span class="text-muted">${esc(exp)}</span></li>`);
			$i.on("click", () => frappe.set_route("Form", doctype, r.name));
			$items.append($i);
		});
		toggle($g.find(".dem-head"), $items);
		return $g;
	}

	function node(cls, icon, title, count, doctype, name, htmlTitle) {
		const $el =
			$(`<div class="dem-node ${cls}"><div class="dem-head"><span><i class="fa ${icon}"></i> ${htmlTitle ? title : title.indexOf("<") > -1 ? title : esc(title)}</span>
			<span class="dem-count">${esc(count)}</span></div><ul class="dem-body"></ul></div>`);
		const $body = $el.find("> .dem-body");
		const $head = $el.find("> .dem-head");
		toggle($head, $body);
		if (doctype) {
			$head
				.find("i")
				.attr("title", __("Open"))
				.on("click", (ev) => {
					ev.stopPropagation();
					frappe.set_route("Form", doctype, name);
				});
		}
		return { el: $el, body: $body };
	}

	$("<style>")
		.html(
			`
		.dem-tree { max-width: 900px; }
		.dem-node { border: 1px solid var(--border-color); border-radius: 10px; margin-bottom: 12px; background: var(--card-bg); }
		.dem-node .dem-node { margin: 8px 0 8px 0; }
		.dem-head { display: flex; justify-content: space-between; align-items: center; padding: 10px 14px; cursor: pointer; font-weight: 500; }
		.dem-head::after { content: "▸"; margin-left: 8px; color: var(--text-muted); transition: transform .2s; }
		.dem-head.expanded::after { transform: rotate(90deg); }
		.dem-head > span:first-child { flex: 1; }
		.dem-body, .dem-items { display: none; list-style: none; margin: 0; padding: 0 14px 10px 22px; }
		.dem-type { color: var(--text-muted); font-weight: 400; margin-left: 6px; }
		.dem-count { color: var(--text-muted); font-size: 12px; font-weight: 400; }
		.dem-badge { background: var(--control-bg); border-radius: 999px; padding: 1px 8px; font-size: 11px; margin-left: 6px; }
		.dem-node.client > .dem-head { font-size: 16px; }
		.dem-node.company { border-left: 4px solid var(--blue-500); }
		.dem-node.entity { border-left: 4px solid var(--green-500); }
		.dem-node.entity.parent { border-left-color: var(--orange-500); }
		.dem-node.entity.subsidiary { border-left-color: var(--purple-500, #7c3aed); }
		.dem-group { list-style: none; margin: 4px 0; }
		.dem-group > .dem-head { padding: 6px 8px; font-size: 13px; }
		.dem-item { display: flex; gap: 10px; align-items: center; padding: 5px 8px; cursor: pointer; border-radius: 6px; font-size: 13px; }
		.dem-item:hover { background: var(--control-bg); }
		.dem-item-label { flex: 1; }
		.dem-empty { color: var(--text-muted); font-size: 12px; padding: 4px 8px; }
	`,
		)
		.appendTo("head");
};
