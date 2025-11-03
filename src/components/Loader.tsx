
export default function Loader() {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-white z-50">
      <div className="relative h-16 w-16">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 h-3 w-3 bg-black rounded-full animate-ping"></div>
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-3 w-3 bg-black rounded-full animate-ping [animation-delay:0.2s]"></div>
        <div className="absolute left-0 top-1/2 -translate-y-1/2 h-3 w-3 bg-black rounded-full animate-ping [animation-delay:0.4s]"></div>
        <div className="absolute right-0 top-1/2 -translate-y-1/2 h-3 w-3 bg-black rounded-full animate-ping [animation-delay:0.6s]"></div>
      </div>
    </div>
  );
}
