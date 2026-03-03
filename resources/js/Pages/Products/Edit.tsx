import React, { useMemo } from "react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, Link, useForm } from "@inertiajs/react";

type Category = {
  id: number;
  name: string;
};

type Product = {
  id: number;
  sku: string;
  name: string;
  description: string | null;
  price: string; // viene como string desde backend (decimal)
  is_active: boolean;
  category_id: number | null;
};

type Props = {
  product: Product;
  categories: Category[];
};

type ProductForm = {
  sku: string;
  name: string;
  description: string;
  price: string;
  is_active: boolean;
  category_id: number | null;
};

export default function Edit({ product, categories }: Props) {
  const form = useForm<ProductForm>({
    sku: product.sku ?? "",
    name: product.name ?? "",
    description: product.description ?? "",
    price: String(product.price ?? ""),
    is_active: !!product.is_active,
    category_id: product.category_id ?? null,
  });

  const { data, errors, processing } = form;

  const canSubmit = useMemo(() => {
    return (
      data.sku.trim() !== "" &&
      data.name.trim() !== "" &&
      String(data.price).trim() !== ""
    );
  }, [data]);

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    form.put(`/products/${product.id}`, { preserveScroll: true });
  }

  return (
    <AuthenticatedLayout
      header={
        <h2 className="text-xl font-semibold leading-tight text-gray-800">
          Editar producto
        </h2>
      }
    >
      <Head title="Editar producto" />

      <div className="py-8">
        <div className="mx-auto max-w-3xl sm:px-6 lg:px-8">
          <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
            <div className="p-6 text-gray-900">
              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-600">Edita los datos del producto.</p>
                <Link className="text-sm text-blue-600 hover:underline" href="/products">
                  Volver
                </Link>
              </div>

              <form onSubmit={submit} className="mt-6 space-y-4">
                {/* Categoría */}
                <div>
                  <label className="block text-sm font-medium">Categoría</label>
                  <select
                    className="mt-1 w-full rounded border px-3 py-2"
                    value={data.category_id ?? ""}
                    onChange={(e) => {
                      const v = e.target.value;
                      form.setData("category_id", v === "" ? null : Number(v));
                    }}
                  >
                    <option value="">(Sin categoría)</option>
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                  {errors.category_id && (
                    <div className="mt-1 text-sm text-red-600">{errors.category_id}</div>
                  )}
                </div>

                {/* SKU */}
                <div>
                  <label className="block text-sm font-medium">SKU</label>
                  <input
                    className="mt-1 w-full rounded border px-3 py-2"
                    value={data.sku}
                    onChange={(e) => form.setData("sku", e.target.value)}
                  />
                  {errors.sku && <div className="mt-1 text-sm text-red-600">{errors.sku}</div>}
                </div>

                {/* Nombre */}
                <div>
                  <label className="block text-sm font-medium">Nombre</label>
                  <input
                    className="mt-1 w-full rounded border px-3 py-2"
                    value={data.name}
                    onChange={(e) => form.setData("name", e.target.value)}
                  />
                  {errors.name && <div className="mt-1 text-sm text-red-600">{errors.name}</div>}
                </div>

                {/* Descripción */}
                <div>
                  <label className="block text-sm font-medium">Descripción</label>
                  <textarea
                    className="mt-1 w-full rounded border px-3 py-2"
                    rows={4}
                    value={data.description}
                    onChange={(e) => form.setData("description", e.target.value)}
                  />
                  {errors.description && (
                    <div className="mt-1 text-sm text-red-600">{errors.description}</div>
                  )}
                </div>

                {/* Precio */}
                <div>
                  <label className="block text-sm font-medium">Precio</label>
                  <input
                    type="text"
                    inputMode="decimal"
                    className="mt-1 w-full rounded border px-3 py-2"
                    value={data.price}
                    onChange={(e) => {
                      // Dejar que escriba normal, y solo convertimos coma a punto al enviar (backend lo acepta igual)
                      form.setData("price", e.target.value);
                    }}
                    placeholder="7990 o 7990.00"
                  />
                  {errors.price && <div className="mt-1 text-sm text-red-600">{errors.price}</div>}
                  <p className="mt-1 text-xs text-gray-500">
                    Tip: si tu teclado usa coma, puedes escribir “7990,50”. Laravel lo validará como número si
                    llega como “7990.50”. Si te da problemas, te lo ajusto en backend.
                  </p>
                </div>

                {/* Activo */}
                <div className="flex items-center gap-2">
                  <input
                    id="is_active"
                    type="checkbox"
                    checked={data.is_active}
                    onChange={(e) =>
                      form.setData((prev) => ({
                        ...prev,
                        is_active: e.target.checked,
                      }))
                    }
                  />
                  <label htmlFor="is_active" className="cursor-pointer text-sm">
                    Activo
                  </label>
                  {errors.is_active && (
                    <div className="ml-2 text-sm text-red-600">{errors.is_active}</div>
                  )}
                </div>

                <div className="flex items-center justify-end gap-2">
                  <button
                    type="submit"
                    disabled={!canSubmit || processing}
                    className="rounded bg-black px-4 py-2 text-white disabled:opacity-50"
                  >
                    {processing ? "Guardando..." : "Guardar cambios"}
                  </button>
                </div>
              </form>

              <p className="mt-4 text-xs text-gray-500">
                Tip: si cambias el SKU por uno existente, la validación te lo va a bloquear.
              </p>
            </div>
          </div>
        </div>
      </div>
    </AuthenticatedLayout>
  );
}