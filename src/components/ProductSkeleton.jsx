export default function ProductSkeleton() {
  return (
    <div className="flex justify-center">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-12 md:gap-18 lg:gap-14 mx-2 my-2">
        {[...Array(10)].map((_, i) => (
          <div
            key={i}
            className="rounded-2xl shadow-md p-2 w-36 h-36 md:w-38 md:h-38 bg-white animate-pulse"
          >
            <div className="flex flex-col gap-2 w-full h-full bg-gray-200 rounded-lg p-2">
              <div className="h-6 w-2/3 bg-gray-300 rounded-lg"></div>
              <div className="h-8 bg-gray-300 rounded"></div>
              <div className="h-6 w-1/3 bg-gray-300 rounded"></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
