import React, { useMemo } from "react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, Link, useForm } from "@inertiajs/react";

type Category = {
  id: number;
  name: string;
  slug: string;
};

type ProductForm = {
  sku: string;
  name: string;
  description: string;
  price: string;
  is_active: boolean;
  category_id: string; // string para <select>
};

export default function Create({ categories }: { categories: Category[] }) {
  const form = useForm<ProductForm>({
    sku: "",
    name: "",
    description: "",
    price: "",
    is_active: true,
    category_id: "", // vacío = sin categoría
  });

  const { data, post, processing, errors } = form;

  const canSubmit = useMemo(() => {
    return (
      data.sku.trim() !== "" &&
      data.name.trim() !== "" &&
      String(data.price).trim() !== ""
    );
  }, [data]);

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    // Mandamos null si viene vacío, para que backend lo acepte como nullable
    post("/products", {
      data: {
        ...data,
        category_id: data.category_id === "" ? null : data.category_id,
      } as any,
    });
  }

  return (
    <AuthenticatedLayout
      header={
        <h2 className="text-xl font-semibold leading-tight text-gray-800">
          Nuevo producto
        </h2>
      }
    >
      <Head title="Nuevo producto" />

      <div className="py-8">
        <div className="mx-auto max-w-3xl sm:px-6 lg:px-8">
          <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
            <div className="p-6 text-gray-900">
              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-600">
                  Crea un producto para el inventario.
                </p>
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
                    value={data.category_id}
                    onChange={(e) => form.setData("category_id", e.target.value)}
                  >
                    <option value="">(Sin categoría)</option>
                    {(categories ?? []).map((c) => (
                      <option key={c.id} value={String(c.id)}>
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
                    placeholder="SKU-001"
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
                    placeholder="Mouse inalámbrico"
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
                    placeholder="Opccional..."
                  />
                  {errors.description && (
                    <div className="mt-1 text-sm text-red-600">{errors.description}</div>
                  )}
                </div>

                {/* Precio */}
                <div>
                  <label className="block text-sm font-medium">Precio</label>
                  <input
                    type="number"
                    step="0.01"
                    className="mt-1 w-full rounded border px-3 py-2"
                    value={data.price}
                    onChange={(e) => form.setData("price", e.target.value)}
                    placeholder="9990"
                  />
                  {errors.price && <div className="mt-1 text-sm text-red-600">{errors.price}</div>}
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
                    aria-describedby={errors.is_active ? "is_active_error" : undefined}
                  />
                  <label htmlFor="is_active" className="cursor-pointer text-sm">
                    Activo
                  </label>

                  {errors.is_active && (
                    <div id="is_active_error" className="ml-2 text-sm text-red-600">
                      {errors.is_active}
                    </div>
                  )}
                </div>

                {/* Botón */}
                <div className="flex items-center justify-end gap-2">
                  <button
                    type="submit"
                    disabled={!canSubmit || processing}
                    className="rounded bg-black px-4 py-2 text-white disabled:opacity-50"
                  >
                    {processing ? "Guardando..." : "Guardar"}
                  </button>
                </div>
              </form>

              <p className="mt-4 text-xs text-gray-500">
                Tip: el SKU debe ser único. Si lo repites, la validación te avisará.
              </p>
            </div>
          </div>
        </div>
      </div>
    </AuthenticatedLayout>
  );
}