export default function LogoCloud() {
  const companies = [
    { name: "Client 1", logo: "/clientlogo/1.png" },
    { name: "Client 2", logo: "/clientlogo/2.png" },
    { name: "Client 3", logo: "/clientlogo/3.png" },
    { name: "Client 4", logo: "/clientlogo/4.png" },
    { name: "Client 5", logo: "/clientlogo/5.png" },
    { name: "Client 6", logo: "/clientlogo/6.png" },
  ];

  return (
    <section className="bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-blue-900 dark:to-indigo-900 py-2">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xl font-bold text-dark-500 tracking-wide">
          Trusted by Professionals from
        </p>
        <div className="mt-6 grid grid-cols-2 gap-8 md:grid-cols-2 lg:grid-cols-6">
          {companies.map((company) => (
            <div key={company.name} className="col-span-1 flex justify-center">
              <div className="h-12 w-24 flex items-center justify-center">
                <img
                  src={company.logo}
                  alt={company.name}
                  className="max-h-full max-w-full  transition-all duration-300"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
