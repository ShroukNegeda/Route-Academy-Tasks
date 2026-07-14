const Footer = () => {
  return (
    <footer className="w-full bg-white px-10 py-6">
      <div className="flex items-center justify-between pb-4">
        <div className="flex items-center gap-2">
          <img src="../public/logo-BfNap0Pe.png" alt="Recipe Logo" className="w-10" />
          <h3 className="text-xl font-semibold">Recipe</h3>
        </div>
        <a href="#" className="text-blue-600 text-lg font-medium">
          Route
        </a>
      </div>
      <div className="border-t border-gray-200 my-3"></div>
      <p className="text-center text-sm text-gray-500">
        © 2025 Nagy Osama™. All Rights Reserved.
      </p>
    </footer>
  );
};

export default Footer;
