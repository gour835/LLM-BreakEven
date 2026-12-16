export default function AmbientBackdrop({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative isolate min-h-screen overflow-x-clip bg-black text-white">
      {/* Floating blurred shapes */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      >
        {/* Pink glow (top-left) */}
        <div className="absolute -top-28 -left-24 h-96 w-96 rounded-full bg-pink-500/20 blur-[120px]" />

        {/* Blue glow (center-right) */}
        <div className="absolute top-1/3 -right-28 h-[28rem] w-[28rem] rounded-full bg-blue-500/20 blur-[130px]" />

        {/* Orange glow (bottom-left/center) */}
        <div className="absolute -bottom-32 left-1/4 h-80 w-80 rounded-full bg-orange-500/20 blur-[120px]" />
      </div>

      {/* Page content */}
      <div className="relative">{children}</div>
    </div>
  );
}