export function wilson(share: number, n: number, z = 1.96): [number, number] {
	const z2 = z * z;
	const denominator = 1 + z2 / n;
	const centre = (share + z2 / (2 * n)) / denominator;
	const margin = (z * Math.sqrt((share * (1 - share)) / n + z2 / (4 * n * n))) / denominator;
	return [Math.max(0, centre - margin), Math.min(1, centre + margin)];
}
