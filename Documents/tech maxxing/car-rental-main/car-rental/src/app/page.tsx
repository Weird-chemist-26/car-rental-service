import { Suspense } from "react";
import { supabase } from "@/lib/supabase";

type Car = {
  id: string;
  name: string;
  brand: string;
  category: string;
  price_per_day: number;
  seats: number;
  transmission: string;
  color: string | null;
};

async function CarList() {
  const { data: cars, error } = await supabase
    .from("cars")
    .select("*")
    .order("price_per_day");

  if (error) {
    return <p className="text-red-600">Could not load cars: {error.message}</p>;
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {(cars as Car[]).map((car) => (
        <article key={car.id} className="rounded-xl border p-5 shadow-sm">
          <p className="text-sm text-gray-500">{car.brand}</p>
          <h2 className="text-xl font-semibold">{car.name}</h2>
          <p className="mt-2 text-sm">
            {car.category} · {car.seats} seats · {car.transmission}
          </p>
          <p className="mt-4 text-lg font-bold">
            ${car.price_per_day}
            <span className="text-sm font-normal"> / day</span>
          </p>
        </article>
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <main className="mx-auto max-w-5xl p-8">
      <h1 className="mb-8 text-3xl font-bold">Available Cars</h1>
      <Suspense fallback={<p>Loading cars...</p>}>
        <CarList />
      </Suspense>
    </main>
  );
}