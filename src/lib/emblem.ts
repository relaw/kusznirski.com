const RAMP = ' .,-~:;=!*#$@';
const BOUND = { x: 1.5, y: 0.85, z: 1.5 };
const LIFT = 0.62;

function cylinder(x: number, y: number, z: number, radius: number, bottom: number, top: number) {
	const half = (top - bottom) / 2;
	const dx = Math.hypot(x, z) - radius;
	const dy = Math.abs(y - (bottom + half)) - half;
	return Math.min(Math.max(dx, dy), 0) + Math.hypot(Math.max(dx, 0), Math.max(dy, 0));
}

function box(x: number, y: number, z: number, bx: number, by: number, bz: number) {
	const qx = Math.abs(x) - bx;
	const qy = Math.abs(y) - by;
	const qz = Math.abs(z) - bz;
	return Math.hypot(Math.max(qx, 0), Math.max(qy, 0), Math.max(qz, 0)) + Math.min(Math.max(qx, qy, qz), 0);
}

function hat(x: number, y: number, z: number): [number, number] {
	const py = y + LIFT;
	const reach = Math.hypot(x, z);
	const edge = Math.min(reach / 1.32, 1);
	const edge2 = edge * edge;
	const curl = 0.16 * edge2 * edge2 * edge * (0.6 + (0.4 * Math.abs(x)) / (reach || 1));
	const brim = cylinder(x, py - curl, z, 1.32, -0.035, 0.035) - 0.012;
	const crown = cylinder(x, py, z, 0.7 - 0.05 * Math.max(0, py) / 1.3, 0, 1.3) - 0.02;
	const band = cylinder(x, py, z, 0.725, 0.05, 0.3);
	const bow = box(x - 0.74, py - 0.175, z, 0.05, 0.1, 0.16);
	let distance = brim;
	let material = 0;
	if (crown < distance) [distance, material] = [crown, 0];
	if (band < distance) [distance, material] = [band, 1];
	if (bow < distance) [distance, material] = [bow, 1];
	return [distance, material];
}

const shape = (x: number, y: number, z: number) => hat(x, y, z)[0];

export function renderEmblem(cols: number, rows: number, cellRatio: number, yaw: number, pitch: number) {
	const [sy, cy, sp, cp] = [Math.sin(yaw), Math.cos(yaw), Math.sin(pitch), Math.cos(pitch)];
	const toObject = (x: number, y: number, z: number): [number, number, number] => {
		const y1 = y * cp - z * sp;
		const z1 = y * sp + z * cp;
		return [x * cy + z1 * sy, y1, -x * sy + z1 * cy];
	};
	const width = cols * cellRatio;
	const fit = Math.min(width / 3.3, rows / 2.9);
	const camera = 7;
	const [ox, oy, oz] = toObject(0, 0, -camera);
	const [lx, ly, lz] = toObject(-0.55, 0.7, -0.45);
	let out = '';
	for (let row = 0; row < rows; row++) {
		for (let col = 0; col < cols; col++) {
			const u = ((col + 0.5) * cellRatio - width / 2) / fit;
			const v = (rows / 2 - (row + 0.5)) / fit;
			let [dx, dy, dz] = toObject(u / camera, v / camera, 1);
			const length = Math.hypot(dx, dy, dz);
			dx /= length;
			dy /= length;
			dz /= length;
			let near = 0;
			let far = Infinity;
			for (const [o, d, b] of [
				[ox, dx, BOUND.x],
				[oy, dy, BOUND.y],
				[oz, dz, BOUND.z],
			]) {
				const a = (-b - o) / d;
				const c = (b - o) / d;
				near = Math.max(near, Math.min(a, c));
				far = Math.min(far, Math.max(a, c));
			}
			let glyph = ' ';
			if (near < far) {
				let s = near;
				for (let step = 0; step < 40 && s < far; step++) {
					const px = ox + dx * s;
					const py = oy + dy * s;
					const pz = oz + dz * s;
					const [d, material] = hat(px, py, pz);
					if (d < 0.006) {
						const e = 0.004;
						const nx = shape(px + e, py, pz) - shape(px - e, py, pz);
						const ny = shape(px, py + e, pz) - shape(px, py - e, pz);
						const nz = shape(px, py, pz + e) - shape(px, py, pz - e);
						const n = Math.hypot(nx, ny, nz) || 1;
						const light = Math.max(0, (nx * lx + ny * ly + nz * lz) / n);
						const facing = Math.max(0, -(nx * dx + ny * dy + nz * dz) / n);
						const level = material === 1 ? 0.1 + 0.3 * light : 0.15 + 0.6 * light + 0.25 * facing;
						glyph = RAMP[Math.max(1, Math.min(RAMP.length - 1, Math.round(level * (RAMP.length - 1))))];
						break;
					}
					s += d;
				}
			}
			out += glyph;
		}
		out += '\n';
	}
	return out;
}
