/** Arabic plural for a reading-time label. */
export function readLabel(mins: number): string {
    if (mins <= 1) return 'قراءة دقيقة';
    if (mins === 2) return 'قراءة دقيقتين';
    if (mins <= 10) return `قراءة ${mins} دقائق`;
    return `قراءة ${mins} دقيقة`;
}
