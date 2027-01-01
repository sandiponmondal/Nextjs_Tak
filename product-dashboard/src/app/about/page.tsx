
export default function AboutPage() {
    return (
        <main className="mx-auto min-h-screen w-full max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
            <div className="mx-auto max-w-3xl rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-10">
                <h1 className="text-3xl font-bold text-brand sm:text-4xl">
                    About This Project
                </h1>

                <p className="mt-4 text-base leading-7 text-gray-600 sm:text-lg">
                    This is a Product Inventory Management Application
                    developed using Next.js and NestJS.
                </p>

                <div className="mt-8 border-t border-gray-200 pt-6">
                    <h2 className="text-xl font-bold text-gray-900 sm:text-2xl">
                        Student Information
                    </h2>

                    <div className="mt-4 space-y-3 text-sm text-gray-700 sm:text-base">
                        <p>
                            <strong className="text-gray-900">Name:</strong>{" "}
                            Sandipon Mondal
                        </p>

                        <p>
                            <strong className="text-gray-900">ID:</strong>{" "}
                            23-53666-3
                        </p>
                    </div>
                </div>
            </div>
        </main>
    );
}
