// Made from the source of the app; not to be changed here.
// packages/ui/src/looks/colour.ts
var BLACK = [
	0,
	0,
	0
];
var WHITE = [
	255,
	255,
	255
];
var parseHex = (text) => /^#[0-9a-fA-F]{6}$/.test(text) ? [
	parseInt(text.slice(1, 3), 16),
	parseInt(text.slice(3, 5), 16),
	parseInt(text.slice(5, 7), 16)
] : null;
var hex = (c) => `#${c.map((v) => Math.round(v).toString(16).padStart(2, "0")).join("")}`;
var rgba = (c, alpha) => `rgb(${c.map(Math.round).join(" ")} / ${alpha})`;
/** `amount` of `to` in `from`. */
var mix = (from, to, amount) => [
	Math.round(from[0] + (to[0] - from[0]) * amount),
	Math.round(from[1] + (to[1] - from[1]) * amount),
	Math.round(from[2] + (to[2] - from[2]) * amount)
];
var linear = (v) => v <= 10.31475 ? v / 255 / 12.92 : ((v / 255 + .055) / 1.055) ** 2.4;
var luminance = (c) => .2126 * linear(c[0]) + .7152 * linear(c[1]) + .0722 * linear(c[2]);
function contrast(a, b) {
	const [high, low] = [luminance(a), luminance(b)].sort((x, y) => y - x);
	return (high + .05) / (low + .05);
}
var worst = (c, against) => Math.min(...against.map((b) => contrast(c, b)));
/**
* `colour`, moved towards black or white just far enough to read `least` to 1 on every one of
* `against`; where neither gets that far, the end that gets further.
*/
function mend(colour, against, least) {
	if (worst(colour, against) >= least) return colour;
	const end = worst(BLACK, against) > worst(WHITE, against) ? BLACK : WHITE;
	for (let step = 1; step <= 100; step++) {
		const moved = mix(colour, end, step / 100);
		if (worst(moved, against) >= least) return moved;
	}
	return end;
}
// packages/ui/src/looks/shapes.ts
var svg = (width, height, inside) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='${width}' height='${height}' viewBox='0 0 ${width} ${height}'>${inside}</svg>`)}")`;
var round = (points) => points.map(([x, y, r]) => `<circle cx='${x}' cy='${y}' r='${r}'/>`).join("");
var PETALS = round([
	[
		12,
		6.4,
		4.4
	],
	[
		17.4,
		10.3,
		4.4
	],
	[
		15.3,
		16.7,
		4.4
	],
	[
		8.7,
		16.7,
		4.4
	],
	[
		6.6,
		10.3,
		4.4
	]
]);
var PADS = `${round([
	[
		4.6,
		10.4,
		2.3
	],
	[
		9,
		5.6,
		2.5
	],
	[
		15,
		5.6,
		2.5
	],
	[
		19.4,
		10.4,
		2.3
	]
])}<path d='M12 10.4c3.6 0 7 3.6 7 7 0 2.6-1.9 4.1-4.1 4.1-1.2 0-1.9-.4-2.9-.4s-1.7.4-2.9.4C6.9 21.5 5 20 5 17.4c0-3.4 3.4-7 7-7z'/>`;
/** The outline, and the tick on it when it is filled. In a square of 24. */
var CHECKS = {
	heart: ["<path d='M12 21C5.5 16.4 2 12.9 2 8.7 2 5.6 4.3 3.4 7.2 3.4c2 0 3.7 1 4.8 2.7 1.1-1.7 2.8-2.7 4.8-2.7C19.7 3.4 22 5.6 22 8.7c0 4.2-3.5 7.7-10 12.3z'/>", "M7.8 10.6l3.1 3.2 5.5-5.9"],
	star: ["<path d='M12 1.9l3 6.5 7.1.8-5.3 4.8 1.5 7-6.3-3.6L5.7 21l1.5-7L1.9 9.2 9 8.4z'/>", "M8.3 12.1l2.8 2.9 4.7-5.2"],
	flower: [PETALS, "M7.9 12l3 3 5.4-5.8"],
	paw: [PADS, "M8.6 16.1l2.5 2.4 4.3-4.6"]
};
var check = (shape, { soft, paper, accent, onAccent }, on) => {
	const [outline, tick] = CHECKS[shape];
	const colour = on ? accent : soft;
	return svg(24, 24, `<g fill='${colour}' stroke='${colour}' stroke-width='${on ? 1 : 2}' stroke-linejoin='round'>${outline}</g>${on ? `<path d='${tick}' fill='none' stroke='${onAccent}' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'/>` : `<g fill='${paper}' stroke='${paper}' stroke-width='.4'>${outline}</g>`}`);
};
/** A frame drawn with a crayon: corners of 16 and sides of 48 that meet where they repeat. */
var CRAYON = [[
	"M16 4.5C24 3 34 6 42 4.2S56 5.5 64 4.5c7 .2 11 4 11.3 11.5C76.5 24 74 33 75.6 42S74.5 56 75.3 64c-.3 7-4 11-11.3 11.3C55 76.4 47 74 38 75.7S24 74.5 16 75.3C9 75 4.9 71 4.5 64 3.3 55 6 47 4.4 38S5.5 24 4.5 16C5 9 9 4.9 16 4.5z",
	3,
	1
], [
	"M16 6.2C26 7.3 33 4.3 43 6.3S55 4.2 64 6.2c5.5.3 9.3 3.6 9.8 9.8C73 25 76 34 73.6 43S75.6 55 73.8 64c-.8 5.7-4 9.3-9.8 9.8C54 73 46 76 37 73.6S25 75.6 16 73.8C10.3 73 6.6 70 6.2 64 7.3 54 4.3 46 6.4 37S4.4 25 6.2 16C6.9 10.3 10 6.7 16 6.2z",
	1.3,
	.55
]];
function drawn(shape, colours) {
	const out = {};
	if (shape.check && shape.check !== "circle") {
		out["--check-off"] = check(shape.check, colours, false);
		out["--check-on"] = check(shape.check, colours, true);
	}
	if (shape.line === "wavy") out["--wave"] = svg(16, 7, `<path d='M0 3.5Q4 -1.5 8 3.5T16 3.5' fill='none' stroke='${colours.line}' stroke-width='1.5'/>`);
	if (shape.cards === "sketch") out["--sketch"] = svg(80, 80, CRAYON.map(([path, width, opacity]) => `<path d='${path}' fill='none' stroke='${colours.edge}' stroke-width='${width}' stroke-linejoin='round' opacity='${opacity}'/>`).join(""));
	return out;
}
// packages/ui/src/looks/derive.ts
/** Ours, where a theme says nothing: they mean the same under every theme. */
var OURS = {
	light: {
		danger: "#c2271d",
		good: "#1f7a3d",
		found: "#ffe58a",
		foundCurrent: "#ffb84d",
		dangerFill: "#cf3027",
		neutralFill: "#6e6e75"
	},
	dark: {
		danger: "#ff8a80",
		good: "#6fd08c",
		found: "#6b5512",
		foundCurrent: "#9c5800",
		dangerFill: "#b8342c",
		neutralFill: "#5b5b61"
	}
};
/** Without a theme a ticked line has 3.3 to 1 in the light and 4.7 in the dark; under one never less. */
var DONE_LEAST = {
	light: 3.9,
	dark: 4.7
};
/** `more`: the system asks for more contrast. */
function deriveVars(theme, scheme, more = false) {
	const file = theme[scheme];
	const dark = scheme === "dark";
	let mended = false;
	const given = (role) => file[role] ? parseHex(file[role]) : null;
	const readable = (role, colour, against, least) => {
		const moved = mend(colour, against, least);
		if (role && file[role] && moved !== colour) mended = true;
		return moved;
	};
	const textLeast = more ? 7 : 4.5;
	const paper = given("paper");
	const under = theme.background ? [
		paper,
		mix(paper, BLACK, .12),
		mix(paper, WHITE, .12)
	] : [paper];
	const ink = readable("ink", given("ink"), under, textLeast);
	/** A surface words lie on: one that would swallow the ink is taken back towards the paper. */
	const surface = (role, otherwise) => {
		let colour = given(role) ?? otherwise;
		for (let step = 1; step <= 10 && contrast(ink, colour) < 4.5; step++) {
			colour = mix(given(role) ?? otherwise, paper, step / 10);
			if (file[role]) mended = true;
		}
		return colour;
	};
	const list = surface("list", mix(paper, ink, .02));
	const side = surface("side", mix(paper, ink, .065));
	const grouped = surface("grouped", dark ? mix(paper, BLACK, .45) : mix(paper, ink, .065));
	const float = surface("float", dark ? mix(paper, ink, .08) : paper);
	const accent = readable("accent", given("accent"), [
		paper,
		list,
		grouped,
		float
	], more ? 7 : 4.5);
	const chosen = surface("chosen", mix(paper, accent, dark ? .26 : .16));
	const chosenSide = surface("chosenSide", mix(side, ink, dark ? .14 : .09));
	const soft = readable("soft", given("soft") ?? mix(ink, paper, more ? .15 : .34), [
		paper,
		list,
		side,
		grouped,
		float
	], textLeast);
	const softChosen = readable("softChosen", given("softChosen") ?? mix(ink, paper, .24), [chosen, chosenSide], textLeast);
	const line = given("line") ?? mix(paper, ink, more ? .45 : .12);
	const on = readable("onAccent", given("onAccent") ?? (contrast(accent, WHITE) >= 4.5 ? WHITE : mix(accent, BLACK, .82)), [accent], 4.5);
	const ours = OURS[scheme];
	const danger = readable("danger", given("danger") ?? parseHex(ours.danger), [
		paper,
		float,
		grouped
	], textLeast);
	const good = readable("good", given("good") ?? parseHex(ours.good), [
		paper,
		float,
		grouped
	], textLeast);
	/** What a find has marked keeps the ink on it readable. */
	const marked = (role) => {
		let colour = given(role) ?? parseHex(ours[role]);
		for (let step = 1; step <= 10 && contrast(ink, colour) < 3; step++) colour = mix(given(role) ?? parseHex(ours[role]), paper, step / 10);
		return colour;
	};
	/** `colour` in the paper, as much of it as leaves the words on it readable. */
	const tinted = (colour, amount, words) => {
		for (let share = amount; share > .01; share -= .02) {
			const tint = mix(paper, colour, share);
			if (words.every((w) => contrast(w, tint) >= 4.5)) return tint;
		}
		return paper;
	};
	/** How much of the ink a ticked line keeps: half, as without a theme, or what makes it as clear as it is there. */
	let done = .5;
	while (done < 1 && Math.min(...under.map((page) => contrast(mix(page, ink, done), page))) < (more ? Math.max(4.5, DONE_LEAST[scheme]) : DONE_LEAST[scheme])) done += .05;
	const edge = given("edge") ?? mix(ink, paper, .2);
	const vars = {
		"--paper": hex(paper),
		"--ink": hex(ink),
		"--accent": hex(accent),
		"--list": hex(list),
		"--side": hex(side),
		"--grouped": hex(grouped),
		"--float": hex(float),
		"--field": given("field") ? hex(given("field")) : rgba(ink, dark ? .14 : .08),
		"--soft": hex(soft),
		"--soft-chosen": hex(softChosen),
		"--line": hex(line),
		"--hover": given("hover") ? hex(given("hover")) : rgba(ink, dark ? .07 : .045),
		"--chosen": hex(chosen),
		"--chosen-side": hex(chosenSide),
		"--on-accent": hex(on),
		"--danger": hex(danger),
		"--good": hex(good),
		"--danger-fill": ours.dangerFill,
		"--neutral-fill": ours.neutralFill,
		"--found": hex(marked("found")),
		"--found-current": hex(marked("foundCurrent")),
		"--shade": dark ? "0 0 0 1px rgb(255 255 255 / 0.1), 0 10px 34px rgb(0 0 0 / 0.55)" : "0 0 0 1px rgb(0 0 0 / 0.08), 0 8px 30px rgb(0 0 0 / 0.16)",
		"--corner": String(theme.corner),
		"--done": done.toFixed(2)
	};
	if (theme.shape) {
		vars["--edge"] = hex(edge);
		vars["--edge-width"] = `${theme.shape.border ?? 2}px`;
		vars["--tint"] = hex(given("tint") ? tinted(given("tint"), 1, [ink, accent]) : tinted(accent, dark ? .3 : .22, [ink, accent]));
		vars["--mark"] = hex(given("mark") ? tinted(given("mark"), 1, [ink]) : tinted(accent, .4, [ink]));
		Object.assign(vars, drawn(theme.shape, {
			edge: hex(edge),
			line: hex(line),
			soft: hex(soft),
			paper: hex(paper),
			accent: hex(accent),
			onAccent: hex(on)
		}));
	}
	return {
		vars,
		mended
	};
}
// packages/ui/src/looks/pictureSize.ts
var ascii = (b, at, text) => [...text].every((c, i) => b[at + i] === c.charCodeAt(0));
function png(b, v) {
	if (b.length < 24 || v.getUint32(0) !== 0x89504e47 || v.getUint32(4) !== 0xd0a1a0a) return null;
	if (v.getUint32(8) !== 13 || !ascii(b, 12, "IHDR")) return null;
	return {
		width: v.getUint32(16),
		height: v.getUint32(20)
	};
}
function webp(b, v) {
	if (b.length < 30 || !ascii(b, 0, "RIFF") || !ascii(b, 8, "WEBP")) return null;
	if (ascii(b, 12, "VP8X")) return {
		width: (v.getUint32(24, true) & 0xffffff) + 1,
		height: (v.getUint32(26, true) >>> 8) + 1
	};
	if (ascii(b, 12, "VP8L")) {
		if (b[20] !== 47) return null;
		const bits = v.getUint32(21, true);
		return {
			width: (bits & 16383) + 1,
			height: (bits >>> 14 & 16383) + 1
		};
	}
	if (!ascii(b, 12, "VP8 ") || b[23] !== 157 || b[24] !== 1 || b[25] !== 42) return null;
	return {
		width: v.getUint16(26, true) & 16383,
		height: v.getUint16(28, true) & 16383
	};
}
function jpeg(b, v) {
	if (b.length < 4 || v.getUint16(0) !== 65496) return null;
	for (let at = 2; at + 9 <= b.length;) {
		if (b[at] !== 255) return null;
		const mark = b[at + 1];
		if (mark === 255) {
			at += 1;
			continue;
		}
		if (mark >= 192 && mark <= 207 && mark !== 196 && mark !== 200 && mark !== 204) return {
			width: v.getUint16(at + 7),
			height: v.getUint16(at + 5)
		};
		const length = v.getUint16(at + 2);
		if (mark < 192 || mark >= 208 && mark <= 218 || length < 2) return null;
		at += 2 + length;
	}
	return null;
}
function pictureSize(bytes) {
	const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
	const size = png(bytes, view) ?? webp(bytes, view) ?? jpeg(bytes, view);
	return size && size.width > 0 && size.height > 0 ? size : null;
}
/** The same of a picture as base64. Of a JPEG the size may stand far in, of the others in the first bytes. */
function base64Size(body) {
	try {
		const bytes = (text) => Uint8Array.from(atob(text), (c) => c.charCodeAt(0));
		const head = bytes(body.slice(0, 64));
		return pictureSize(head[0] === 255 ? bytes(body) : head);
	} catch {
		return null;
	}
}
// packages/ui/src/looks/theme.ts
var MAX_THEME_BYTES = 2097152;
var MAX_PICTURE_BYTES = 524288;
/** Pixels, wide and high: what a picture takes once decoded has nothing to do with its bytes. */
var MAX_PICTURE_SIDE = 2048;
/** What a theme file may name. The first three are needed. */
var ROLES = [
	"paper",
	"ink",
	"accent",
	"list",
	"side",
	"grouped",
	"float",
	"field",
	"soft",
	"softChosen",
	"line",
	"hover",
	"chosen",
	"chosenSide",
	"found",
	"foundCurrent",
	"danger",
	"good",
	"onAccent",
	"edge",
	"mark",
	"tint"
];
/** What the app draws in another way. The first of each list is ours; a word not listed is it too. */
var SHAPES = {
	buttons: [
		"plain",
		"pebble",
		"sticker",
		"tape",
		"sketch"
	],
	cards: [
		"flat",
		"outline",
		"sticker",
		"paper",
		"sketch"
	],
	line: [
		"solid",
		"dashed",
		"dotted",
		"wavy"
	],
	check: [
		"circle",
		"heart",
		"star",
		"flower",
		"paw"
	],
	title: [
		"none",
		"marker",
		"wavy"
	]
};
/** Where a picture may lie, beside the text of a note. */
var PLACES = [
	"list",
	"corner",
	"empty"
];
var ThemeRefused = class extends Error {
	fault;
	constructor(fault) {
		super(fault);
		this.fault = fault;
	}
};
var isObject = (v) => typeof v === "object" && v !== null && !Array.isArray(v);
var own = (o, key) => Object.prototype.hasOwnProperty.call(o, key) ? o[key] : void 0;
var refuse = () => {
	throw new ThemeRefused("invalid");
};
/** A short line of words: no control or direction-changing characters. */
var words = (v) => typeof v === "string" && v.trim().length > 0 && v.length <= 60 && !/[\u0000-\u001f\u007f\u200e\u200f\u202a-\u202e\u2066-\u2069]/.test(v) ? v.trim() : refuse();
function palette(v) {
	if (!isObject(v)) return refuse();
	const out = {};
	for (const role of ROLES) {
		const colour = own(v, role);
		if (colour === void 0) continue;
		if (typeof colour !== "string" || !parseHex(colour)) return refuse();
		out[role] = colour.toLowerCase();
	}
	return out.paper && out.ink && out.accent ? out : refuse();
}
var between = (v, least, most) => typeof v === "number" && v >= least && v <= most ? v : refuse();
/** A picture as data, and nothing that could end the CSS value it is put into. */
function pictureData(v, most = MAX_PICTURE_BYTES) {
	const match = typeof v === "string" ? /^data:image\/(png|jpeg|webp);base64,([A-Za-z0-9+/]+={0,2})$/.exec(v) : null;
	if (!match) return refuse();
	if (match[2].length * 3 / 4 > most) throw new ThemeRefused("large");
	const size = base64Size(match[2]) ?? refuse();
	if (size.width > 2048 || size.height > 2048) throw new ThemeRefused("large");
	return match[0];
}
function picture(v) {
	if (!isObject(v)) return refuse();
	const out = { image: pictureData(own(v, "image")) };
	if (own(v, "dark") !== void 0) out.dark = pictureData(own(v, "dark"));
	if (own(v, "tile") !== void 0) out.tile = between(own(v, "tile"), 16, 1024);
	return out;
}
function pictures(v) {
	if (!isObject(v)) return refuse();
	const out = {};
	for (const place of PLACES) if (own(v, place) !== void 0) out[place] = picture(own(v, place));
	return out;
}
var SHAPE_NAMES = Object.keys(SHAPES);
var isWord = (name, v) => SHAPES[name].includes(v);
function shape(v) {
	if (!isObject(v)) return refuse();
	const out = {};
	for (const name of SHAPE_NAMES) if (isWord(name, own(v, name))) out[name] = own(v, name);
	if (own(v, "border") !== void 0) out.border = between(own(v, "border"), 0, 3);
	return out;
}
var fontName = (v) => typeof v === "string" && /^[A-Za-z0-9][A-Za-z0-9 ]{0,59}$/.test(v) ? v : refuse();
function fonts(v) {
	if (!isObject(v)) return refuse();
	const out = {};
	for (const use of ["text", "title"]) if (own(v, use) !== void 0) out[use] = fontName(own(v, use));
	if (own(v, "app") === true) out.app = true;
	if (own(v, "megabytes") !== void 0) out.megabytes = between(own(v, "megabytes"), 0, 60);
	return out;
}
function parseTheme(text) {
	if (text.length > 2097152 || new TextEncoder().encode(text).length > 2097152) throw new ThemeRefused("large");
	let file;
	try {
		file = JSON.parse(text.replace(/^\ufeff/, ""));
	} catch {
		return refuse();
	}
	if (!isObject(file)) return refuse();
	const format = own(file, "peachTheme");
	if (typeof format === "number" && format > 1) throw new ThemeRefused("newer");
	if (format !== 1) return refuse();
	const id = own(file, "id");
	const version = own(file, "version");
	const name = own(file, "name");
	if (typeof id !== "string" || !/^[a-z0-9][a-z0-9._-]{0,99}$/.test(id)) return refuse();
	if (typeof version !== "number" || !Number.isInteger(version) || version < 1) return refuse();
	if (!isObject(name)) return refuse();
	const named = {};
	for (const lang of ["ko", "en"]) if (own(name, lang) !== void 0) named[lang] = words(own(name, lang));
	if (!named.ko && !named.en) return refuse();
	const theme = {
		id,
		version,
		name: named,
		corner: 1
	};
	for (const said of ["author", "licence"]) if (own(file, said) !== void 0) theme[said] = words(own(file, said));
	for (const scheme of ["light", "dark"]) if (own(file, scheme) !== void 0) theme[scheme] = palette(own(file, scheme));
	if (!theme.light && !theme.dark) return refuse();
	if (own(file, "corner") !== void 0) theme.corner = between(own(file, "corner"), 0, 2);
	if (own(file, "background") !== void 0) theme.background = picture(own(file, "background"));
	if (own(file, "pictures") !== void 0) theme.pictures = pictures(own(file, "pictures"));
	if (own(file, "shape") !== void 0) theme.shape = shape(own(file, "shape"));
	if (own(file, "fonts") !== void 0) theme.fonts = fonts(own(file, "fonts"));
	return theme;
}
/** What of a theme's file this version passes over: for its maker (looks/check.mjs), not for a user. */
function passedOver(file) {
	if (!isObject(file)) return [];
	const out = [];
	const known = (v, keys, at) => {
		if (isObject(v)) {
			for (const key of Object.keys(v)) if (!keys.includes(key)) out.push(at + key);
		}
	};
	known(file, [
		"peachTheme",
		"id",
		"version",
		"name",
		"author",
		"licence",
		"light",
		"dark",
		"corner",
		"background",
		"pictures",
		"shape",
		"fonts"
	], "");
	known(own(file, "name"), ["ko", "en"], "name.");
	for (const scheme of ["light", "dark"]) known(own(file, scheme), ROLES, `${scheme}.`);
	known(own(file, "background"), [
		"image",
		"dark",
		"tile"
	], "background.");
	const places = own(file, "pictures");
	known(places, PLACES, "pictures.");
	if (isObject(places)) for (const place of PLACES) known(own(places, place), [
		"image",
		"dark",
		"tile"
	], `pictures.${place}.`);
	known(own(file, "fonts"), [
		"text",
		"title",
		"app",
		"megabytes"
	], "fonts.");
	const drawn = own(file, "shape");
	known(drawn, [...SHAPE_NAMES, "border"], "shape.");
	if (isObject(drawn)) {
		for (const name of SHAPE_NAMES) if (own(drawn, name) !== void 0 && !isWord(name, own(drawn, name))) out.push(`shape.${name}: ${JSON.stringify(own(drawn, name))}`);
	}
	return out;
}
export { MAX_PICTURE_BYTES, MAX_PICTURE_SIDE, MAX_THEME_BYTES, SHAPES, ThemeRefused, base64Size, contrast, deriveVars, parseHex, parseTheme, passedOver };
