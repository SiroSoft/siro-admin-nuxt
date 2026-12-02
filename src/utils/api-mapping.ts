import type { Product, CreateProductRequest, UpdateProductRequest } from "~/types/product"

export function mapProductFromApi(product: Product) {
  return { ...product, image: product.cover_image }
}
export function mapProductToApi(product: (CreateProductRequest | UpdateProductRequest) & { image?: string | null }) {
  const { image, ...rest } = product
  return { ...rest, cover_image: image || null }
}
