export function normalizeText(text: string | null): string {
    return (text ?? '').replace(/\u00a0/g, ' ').trim();
}