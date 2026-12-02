// Shares text through the native share sheet (phones) or copies it to the
// clipboard (desktop). Resolves to 'shared', 'copied' or 'cancelled';
// rejects only when neither works.
export async function shareText(text) {
    if (navigator.share) {
        try {
            // The link goes inside the text: some apps drop the text when a
            // separate `url` is passed.
            await navigator.share({text});
            return 'shared';
        } catch (error) {
            if (error && error.name === 'AbortError') return 'cancelled';
            // Any other failure: fall back to the clipboard.
        }
    }
    await navigator.clipboard.writeText(text);
    return 'copied';
}
