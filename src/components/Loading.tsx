export function Loading({ label = 'Loading' }: { label?: string }) {
  return (
    <p role="status" className="muted py-8 text-sm">
      {label}…
    </p>
  );
}
