import axios from "axios";
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router";
import { Input } from "../ui/input";

const api = "https://test-swagger-2ph6.onrender.com/catalogs";

type Catalog = {
  id: number;
  slug: string;
  name: string;
};

function CatalogPage() {
  const [data, setData] = useState<Catalog[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function getCatalogs() {
    try {
      const res = await axios.get(api);
      const result = res.data;
      const catalogs = Array.isArray(result)
        ? result
        : Array.isArray(result?.data)
          ? result.data
          : [];
      setData(catalogs);
    } catch (error) {
      console.error(error);
      setError("Catalogs could not be loaded.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getCatalogs();
  }, []);

  const filteredCatalogs = useMemo(() => {
    return data.filter((catalog) =>
      `${catalog.name} ${catalog.slug}`.toLowerCase().includes(search.toLowerCase()),
    );
  }, [data, search]);

  return (
    <main className="mx-auto grid w-full max-w-6xl gap-4 p-6">
      <h1 className="text-2xl font-semibold">Catalog</h1>
      <Input
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        placeholder="Search catalog..."
        className="max-w-sm"
      />
      {loading && <p>Loading...</p>}
      {error && <p className="text-sm text-red-600">{error}</p>}
      {!loading && !error && filteredCatalogs.length === 0 && <p>No catalogs found.</p>}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {filteredCatalogs.map((catalog) => (
          <div key={catalog.id} className="grid gap-2 border p-3">
            <p>ID: {catalog.id}</p>
            <p>{catalog.name}</p>
            <p>{catalog.slug}</p>
            <Link className="text-sm underline" to={`/products?catalogId=${catalog.id}`}>
              Products
            </Link>
          </div>
        ))}
      </div>
    </main>
  );
}

export default CatalogPage;
