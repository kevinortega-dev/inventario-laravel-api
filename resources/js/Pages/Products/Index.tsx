import React from "react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, Link, router } from "@inertiajs/react";

type Category = {
  id: number;
  name: string;
  slug: string;
};

type Product = {
  id: number;
  sku: string;
  name: string;
  price: string;
  is_active: boolean;
  category?: Category | null;
};

type PaginationLink = {
  url: string | null;
  label: string;
  active: boolean;
};

type Paginated<T> = {
  data: T[];
  links: PaginationLink[];
};

/* 🔥 Formateador de moneda CLP (tolera coma y punto) */
function formatCLP(value: string | number) {
  const normalized = String(value).replace(",", "."); // "7989,99" -> "7989.99"
  const n = Number(normalized);

  if (Number.isNaN(n)) return String(value);

  return new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: "CLP",
    maximumFractionDigits: 0,
  }).format(n);
}

export default function Index({
  products,
  filters,
}: {
  products: Paginated<Product>;
  filters: { search: string };
}) {
  return (
    <AuthenticatedLayout
      header={
        <h2 className="text-xl font-semibold leading-tight text-gray-800">
          Productos
        </h2>
      }
    >
      <Head title="Productos" />

      <div className="py-8">
        <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
            <div className="p-6 text-gray-900">
              {/* Header */}
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-gray-600">
                  Lista de productos (alta/edición lista, con categorías).
                </p>

                <div className="flex w-full flex-col gap-2 sm:w-full sm:flex-row sm:items-center sm:gap-3">
                  <input
                    className="w-full rounded border px-3 py-2 text-sm sm:w-80"
                    placeholder="Buscar por SKU o nombre..."
                    defaultValue={filters.search ?? ""}
                    onChange={(e) => {
                      const value = e.target.value;
                      router.get(
                        "/products",
                        { search: value },
                        { preserveState: true, replace: true }
                      );
                    }}
                  />

                  <Link
                    href="/products/create"
                    className="inline-flex w-full items-center justify-center rounded-md bg-black px-4 py-2 text-sm font-medium text-white hover:opacity-90 sm:w-auto whitespace-nowrap"
                  >
                    + Nuevo producto
                  </Link>
                </div>
              </div>

              {/* Table */}
              <div className="mt-6 overflow-x-auto">
                <table className="min-w-full text-sm">
                  <thead>
                    <tr className="border-b">
                      <th className="py-2 text-left">SKU</th>
                      <th className="py-2 text-left">Nombre</th>
                      <th className="py-2 text-left">Categoría</th>
                      <th className="py-2 text-left">Precio</th>
                      <th className="py-2 text-left">Activo</th>
                      <th className="py-2 text-left">Acciones</th>
                    </tr>
                  </thead>

                  <tbody>
                    {products.data.length === 0 ? (
                      <tr>
                        <td className="py-4 text-gray-500" colSpan={6}>
                          No hay productos aún.
                        </td>
                      </tr>
                    ) : (
                      products.data.map((p) => (
                        <tr key={p.id} className="border-b">
                          <td className="py-2">{p.sku}</td>
                          <td className="py-2">{p.name}</td>

                          <td className="py-2">
                            {p.category?.name ?? (
                              <span className="text-gray-400">
                                (Sin categoría)
                              </span>
                            )}
                          </td>

                          {/* 🔥 Precio formateado */}
                          <td className="py-2 font-medium">
                            {formatCLP(p.price)}
                          </td>

                          <td className="py-2">{p.is_active ? "Sí" : "No"}</td>

                          <td className="py-2">
                            <div className="flex gap-3">
                              <Link
                                className="text-blue-600 hover:underline"
                                href={`/products/${p.id}/edit`}
                              >
                                Editar
                              </Link>

                              <button
                                type="button"
                                className="text-red-600 hover:underline"
                                onClick={() => {
                                  if (confirm("¿Eliminar este producto?")) {
                                    router.delete(`/products/${p.id}`, {
                                      preserveScroll: true,
                                    });
                                  }
                                }}
                              >
                                Eliminar
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              <div className="mt-4 flex flex-wrap gap-2">
                {(products.links ?? []).map((l, idx) => (
                  <Link
                    key={idx}
                    href={l.url ?? ""}
                    preserveScroll
                    className={[
                      "rounded border px-2 py-1 text-xs",
                      l.active ? "bg-black text-white" : "bg-white text-gray-700",
                      !l.url
                        ? "pointer-events-none opacity-40"
                        : "hover:bg-gray-50",
                    ].join(" ")}
                    dangerouslySetInnerHTML={{ __html: l.label }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </AuthenticatedLayout>
  );
}