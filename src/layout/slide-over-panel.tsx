import type { Lead } from "../App";

type Props = {
  isAnimating: boolean;
  closeSlideover: () => void;
  selectedLead: Lead
}

export function SlideOverPanel({ isAnimating, closeSlideover, selectedLead }: Props) {
  return (
    <div className="fixed inset-y-0 right-0 flex max-w-full pl-10">
      <div
        className={`pointer-events-auto w-screen max-w-md transform transition-all duration-300 ease-in-out ${
          isAnimating
            ? "translate-x-0 opacity-100"
            : "translate-x-full opacity-0"
        }`}
      >
        <div className="flex h-full flex-col overflow-y-scroll bg-white dark:bg-gray-800 py-6 shadow-xl">
          {/* Header */}
          <div
            className={`px-4 sm:px-6 transform transition-all duration-200 delay-100 ${
              isAnimating
                ? "translate-y-0 opacity-100"
                : "translate-y-4 opacity-0"
            }`}
          >
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold leading-6 text-gray-900 dark:text-white">
                Lead Details
              </h2>
              <button
                type="button"
                onClick={closeSlideover}
                className="rounded-md bg-white dark:bg-gray-800 text-gray-400 hover:text-gray-500 cursor-pointer focus:outline-none focus:ring-2 focus:ring-indigo-500 transform transition-all duration-200 hover:scale-110 active:scale-95"
              >
                <span className="sr-only">Close panel</span>
                <svg
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
          </div>

          {/* Content */}
          <div
            className={`relative mt-6 flex-1 px-4 sm:px-6 transform transition-all duration-300 delay-150 ${
              isAnimating
                ? "translate-y-0 opacity-100"
                : "translate-y-6 opacity-0"
            }`}
          >
            {selectedLead && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                    {selectedLead.name}
                  </h3>
                  <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                    {selectedLead.email}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                      Source
                    </label>
                    <p className="mt-1 text-sm text-gray-900 dark:text-white">
                      {selectedLead.source}
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                      Lead Score
                    </label>
                    <div className="mt-1">
                      <div className="flex items-center">
                        <span className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">
                          {selectedLead.score}
                        </span>
                        <span className="ml-2 text-sm text-gray-500 dark:text-gray-400">
                          / 100
                        </span>
                      </div>
                      <div className="mt-2 w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                        <div
                          className="bg-indigo-600 dark:bg-indigo-500 h-2 rounded-full transition-all duration-500"
                          style={{ width: `${selectedLead.score}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                      ID
                    </label>
                    <p className="mt-1 text-sm font-mono text-gray-900 dark:text-white">
                      {selectedLead.id}
                    </p>
                  </div>
                </div>

                {/* Action Buttons */}
                <div
                  className={`flex flex-col space-y-3 pt-6 transform transition-all duration-300 delay-200 ${
                    isAnimating
                      ? "translate-y-0 opacity-100"
                      : "translate-y-4 opacity-0"
                  }`}
                >
                  <button
                    type="button"
                    className="w-full rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 hover:shadow-lg hover:scale-105 active:scale-95 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                  >
                    Save
                  </button>
                  <button
                    type="button"
                    className="w-full rounded-md bg-red-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-red-500 hover:shadow-lg hover:scale-105 active:scale-95 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
                  >
                    Delete Lead
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
