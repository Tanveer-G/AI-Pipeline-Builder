import { memo } from "react";

const CURRENT_YEAR = new Date().getFullYear();

const Footer: React.FC = () => {
  return (
    <footer
      role="contentinfo"
      className="mt-12 bg-gray-800 py-6 text-sm text-gray-400"
    >
      <div className="mx-auto max-w-7xl px-4 text-center">
        <p className="font-medium text-white">AI Pipeline Builder</p>

        <p className="mt-1">
          © {CURRENT_YEAR} Tanveer H. · Built with React, TypeScript & React
          Flow
        </p>
      </div>
    </footer>
  );
};

export default memo(Footer);
