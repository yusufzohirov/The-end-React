import axios from "axios";
import { useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router";
import { getToken } from "@/lib/Token";
import { Button } from "../ui/button";
import { Input } from "../ui/input";

const api = "https://test-swagger-2ph6.onrender.com/products";

type Product = {
  id: number;
  name: string;
  image?: string;
  imageUrl?: string;
  description?: string;
  catalogId?: number | string;
  catalogID?: number | string;
  categoryId?: number | string;
  catalog?: { id?: number | string; name?: string };
  category?: { id?: number | string };
};

function ProductPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [data, setData] = useState<Product[]>([]);
  const [dataPage, setDataPage] = useState(1);
  const [dataTotalPage, setDataTotalPage] = useState(1);
  const [dataLimit, setDataLimit] = useState(5);
  const [search, setSearch] = useState("");
  const [catalogId, setCatalogId] = useState(searchParams.get("catalogId") ?? "");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function getProducts() {
    try {
      setError("");
      setLoading(true);
      const res = await axios.get(api + `?page=${dataPage}&limit=${dataLimit}`, {
        headers: {
          Authorization: "Bearer " + getToken(),
        },
      });
      const result = res.data;
      const products = Array.isArray(result)
        ? result
        : Array.isArray(result?.data)
          ? result.data
          : [];
      setData(products);
      setDataTotalPage(Number(result?.totalPages ?? 1));
    } catch (error) {
      console.error(error);
      setError("Products could not be loaded.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getProducts();
  }, [dataPage, dataLimit]);

  const filteredProducts = useMemo(() => {
    return data.filter((product) => {
      const matchesName = product.name.toLowerCase().includes(search.toLowerCase());
      const productCatalogId =
        product.catalogId ??
        product.catalogID ??
        product.catalog?.id ??
        product.categoryId ??
        product.category?.id;
      const matchesCatalog = !catalogId || String(productCatalogId ?? "") === catalogId;
      return matchesName && matchesCatalog;
    });
  }, [data, search, catalogId]);

  return (
    <main className="mx-auto grid w-full max-w-6xl gap-4 p-6">
      <h1 className="text-2xl font-semibold">Product</h1>
      <div className="grid gap-3 sm:grid-cols-2">
        <Input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search product..."
        />
        <Input
          value={catalogId}
          onChange={(event) => setCatalogId(event.target.value)}
          placeholder="Catalog ID"
        />
      </div>
      {loading && <p>Loading...</p>}
      {error && <p className="text-sm text-red-600">{error}</p>}
      {!loading && !error && filteredProducts.length === 0 && <p>No products found.</p>}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {filteredProducts.map((product) => {
          const productCatalogId =
            product.catalogId ??
            product.catalogID ??
            product.catalog?.id ??
            product.categoryId ??
            product.category?.id;

          return (
            <div key={product.id} className="grid gap-2 border p-3">
              {(product.image || product.imageUrl) && (
                <img
                  src={product.image || product.imageUrl}
                  alt={product.name}
                  className="h-40 w-full object-contain"
                />
              )}
              <p>ID: {product.id}</p>
              <p>{product.name}</p>
              {productCatalogId !== undefined && <p>Catalog ID: {productCatalogId}</p>}
              <Button variant="outline" onClick={() => navigate(`/products/${product.id}`)}>
                Info
              </Button>
            </div>
          );
        })}
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <select
          value={dataLimit}
          onChange={(event) => {
            setDataLimit(Number(event.target.value));
            setDataPage(1);
          }}
          className="h-9 border bg-background px-3 text-sm"
        >
          <option value="5">5</option>
          <option value="10">10</option>
          <option value="20">20</option>
          <option value="50">50</option>
        </select>
        <div className="flex flex-wrap gap-2">
          {Array.from({ length: Math.max(1, dataTotalPage) }, (_, index) => index + 1).map(
            (page) => (
              <Button
                key={page}
                variant={dataPage === page ? "default" : "outline"}
                onClick={() => setDataPage(page)}
              >
                {page}
              </Button>
            ),
          )}
        </div>
      </div>
    </main>
  );
}

export default ProductPage;
