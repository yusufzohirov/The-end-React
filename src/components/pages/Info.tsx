import { getToken } from "@/lib/Token";
import axios from "axios";
import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { Button } from "../ui/button";

type Product = {
  id: number;
  name: string;
  description?: string;
  catalogId?: number | string;
  price?: number | string;
  image?: string;
  imageUrl?: string;
};

const api = "https://test-swagger-2ph6.onrender.com/products";

function Info() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function getProductInfo() {
    try {
      const res = await axios.get(`${api}/${id}`, {
        headers: {
          Authorization: "Bearer " + getToken(),
        },
      });
      setData(res.data?.data ?? res.data);
    } catch (error) {
      console.error(error);
      setError("Product information could not be loaded.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (id) {
      getProductInfo();
    } else {
      setLoading(false);
    }
  }, [id]);

  const details = useMemo(() => {
    if (!data) return [];
    return [
      { label: "ID", value: data.id },
      { label: "Name", value: data.name },
      { label: "Description", value: data.description },
      { label: "Catalog ID", value: data.catalogId },
      { label: "Price", value: data.price },
    ].filter((item) => item.value !== undefined && item.value !== "");
  }, [data]);

  if (loading) return <p className="p-6">Loading...</p>;
  if (error) return <p className="p-6 text-sm text-red-600">{error}</p>;
  if (!data) return <p className="p-6">Product not found.</p>;

  return (
    <main className="mx-auto grid w-full max-w-4xl gap-4 p-6">
      <div>
        <Button variant="outline" onClick={() => navigate(-1)}>Back</Button>
      </div>
      <h1 className="text-2xl font-semibold">Product Info</h1>
      {(data.image || data.imageUrl) && (
        <img
          src={data.image || data.imageUrl}
          alt={data.name}
          className="h-56 w-full border object-contain"
        />
      )}
      <div className="grid gap-3 border p-4">
        {details.map((item) => (
          <div key={item.label} className="grid gap-1 border-b pb-2 last:border-0">
            <p className="text-sm text-muted-foreground">{item.label}</p>
            <p>{item.value}</p>
          </div>
        ))}
      </div>
    </main>
  );
}

export default Info;
