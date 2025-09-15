
type CountryCardProps = {
  country: string;
  population: number;
  capital: string;
  flag: string;
  region: string;
};

export default function CountryCard({ country, population, capital, flag, region }: Readonly<CountryCardProps>) {
  return (
    <div className="bg-gradient-gray-60050090-deg rounded-xl shadow-md overflow-hidden transition-all duration-300 transform hover:-translate-y-1 hover:shadow-xl">
      <img
        src={flag}
        alt={`${country} flag`}
        className="w-full h-40 object-cover rounded-t-xl"
      />
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-3">{country}</h3>
        <p className="text-gray-600 text-sm mb-2">
          <span className="font-semibold">Population:</span> {population.toLocaleString()}
        </p>
        <p className="text-gray-600 text-sm mb-2">
          <span className="font-semibold">Capital:</span> {capital}
        </p>
        <p className="text-gray-600 text-sm">
          <span className="font-semibold">Region:</span> {region}
        </p>
      </div>
    </div>
  );
}
