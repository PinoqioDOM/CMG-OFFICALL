export default function Footer() {
  return (
    <footer className="bg-brand flex flex-wrap items-center justify-between gap-4 px-[6%] py-6 text-white">
      <h2 className="font-block text-3xl font-bold">2012 წლიდან</h2>

      <div className="flex items-center gap-5">
        <a
          href="https://www.facebook.com/citymanagement1/about"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="ჩვენი Facebook გვერდი"
          className="text-white transition-colors duration-200 hover:text-[#1877F2]"
        >
          <svg className="h-8 w-8" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M24 12a12 12 0 1 0-13.875 11.854v-8.385H7.078V12h3.047V9.356c0-3.007 1.792-4.668 4.533-4.668 1.312 0 2.686.234 2.686.234v2.953H15.83c-1.491 0-1.956.925-1.956 1.874V12h3.328l-.532 3.469h-2.796v8.385A12.003 12.003 0 0 0 24 12z" />
          </svg>
        </a>

        <a
          href="https://www.instagram.com/cmg__group/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="ჩვენი Instagram გვერდი"
          className="group"
        >
          <svg
            className="h-8 w-8 fill-none stroke-2"
            viewBox="0 0 24 24"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="ig-gradient" gradientUnits="userSpaceOnUse" x1="2" y1="22" x2="22" y2="2">
                <stop offset="0" stopColor="#FEDA75" />
                <stop offset="0.35" stopColor="#FA5C7C" />
                <stop offset="0.65" stopColor="#D62FBF" />
                <stop offset="1" stopColor="#8A5CF6" />
              </linearGradient>
            </defs>

            {/* თეთრი ფენა */}
            <g className="stroke-white transition-opacity duration-300 group-hover:opacity-0">
              <rect x="2" y="2" width="20" height="20" rx="6" />
              <circle cx="12" cy="12" r="4.5" />
              <path d="M17.5 6.5h.01" />
            </g>

            {/* გრადიენტის ფენა */}
            <g
              stroke="url(#ig-gradient)"
              className="opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            >
              <rect x="2" y="2" width="20" height="20" rx="6" />
              <circle cx="12" cy="12" r="4.5" />
              <path d="M17.5 6.5h.01" />
            </g>
          </svg>
        </a>
      </div>
    </footer>
  );
}