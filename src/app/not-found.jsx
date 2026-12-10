import Link from "next/link";

export default function NotFound() {
  return (
    <div className="max-w-7xl mx-auto px-4 pt-12 pb-28">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-2.5 text-sm text-gray-500 mb-20"
      >
        <Link href="/" className="hover:text-black transition-colors">
          Home
        </Link>
        <span>/</span>
        <span className="text-black font-medium">404 Error</span>
      </nav>

      {/* Center Content */}
      <div className="flex flex-col items-center justify-center text-center py-8 sm:py-14">
        <h1 className="text-5xl sm:text-7xl md:text-[96px] font-medium tracking-wider text-black leading-tight mb-6">
          404 Not Found
        </h1>

        <p className="text-sm sm:text-base text-black mb-12">
          Your visited page not found. You may go home page.
        </p>

        <Link
          href="/"
          className="inline-flex items-center justify-center h-13 px-11 rounded-[4px] bg-[#DB4444] text-white text-base font-medium hover:bg-[#c53939] hover:-translate-y-0.5 hover:shadow-md active:scale-95 transition-all duration-200"
        >
          Back to home page
        </Link>
      </div>
    </div>
  );
}
