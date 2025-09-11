const AppLoadingPage = () => {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
      <div className="text-center p-8 bg-white rounded-lg shadow-md">
        <div className="flex justify-center items-center mb-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-orange-500"></div>
        </div>
        <h1 className="text-3xl font-semibold text-gray-700">Loading the app...</h1>
        <p className="mt-2 text-gray-500 max-w-sm">
          Please wait while we prepare the data.
        </p>
      </div>
    </div>
  );
};

export default AppLoadingPage;
