export function Content({
  children,
  className = "",
  id,
}: {
  children: React.ReactNode
  className?: string
  id?: string
}) {
  return (
    <div id={id} className={`mx-auto w-full max-w-[960px] max-[1280px]:max-w-[768px] ${className}`}>
      {children}
    </div>
  )
}
