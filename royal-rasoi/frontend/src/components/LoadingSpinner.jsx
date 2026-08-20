export default function LoadingSpinner({ className = "" }) {
  return (
    <div className={`flex items-center justify-center py-10 ${className}`}>
      <div className="h-9 w-9 animate-spin rounded-full border-4 border-marigold/30 border-t-marigold" />
    </div>
  );
}
