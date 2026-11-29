export function DraftPrefix({ draft }: { draft: boolean }) {
  if (!draft) return null
  return <span className="text-draft">[Draft] </span>
}
