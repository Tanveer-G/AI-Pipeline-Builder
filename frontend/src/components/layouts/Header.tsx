function Header() {
  return (
    <header className="bg-white shadow">
      <div className=" mx-auto px-4 md:px-5 lg:px-10 xl:px-20 py-6">
        <h1 className="text-3xl font-bold text-gray-900">
          AI Pipeline Builder
        </h1>
        <p className="text-gray-600 mt-2">
          Build and execute AI workflows with drag-and-drop
        </p>
      </div>
    </header>
  );
}

export default Header;
