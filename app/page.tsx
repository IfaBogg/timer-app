import Stopwatch from "@/components/Stopwatch";

export default function Home() {
  return (
    <main className="h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900">
      <div className="p-10 rounded-2xl shadow-xl bg-white dark:bg-gray-800">
        <h1 className="text-2xl font-bold text-center mb-6">
          Stopwatch Timer
        </h1>

        <Stopwatch />
      </div>
    </main>
  );
}