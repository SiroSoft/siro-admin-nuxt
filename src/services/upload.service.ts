import api from "./api"

/**
 * Image extensions the backend accepts. Kept in sync with the skeleton's
 * `App\Support\Uploader::ALLOWED_EXTENSIONS` (which mirrors
 * `Siro\Core\UploadedFile::ALLOWED_EXTENSIONS`).
 *
 * NOTE (core 1.6.2): SVG was removed from the server allowlist (stored-XSS
 * vector), so an SVG upload now fails with 422 server-side. Reject it here
 * first so the user gets an immediate, clear message instead of a bare 422.
 */
export const ALLOWED_IMAGE_EXTENSIONS = ["jpg", "jpeg", "png", "gif", "webp"] as const

export function assertAllowedImage(file: File): void {
  const ext = file.name.split(".").pop()?.toLowerCase() ?? ""
  if (!ALLOWED_IMAGE_EXTENSIONS.includes(ext as (typeof ALLOWED_IMAGE_EXTENSIONS)[number])) {
    throw new Error(`File type '${ext || "unknown"}' not allowed. Allowed: ${ALLOWED_IMAGE_EXTENSIONS.join(", ")}`)
  }
}

interface UploadResponse {
  success: boolean
  data: { url: string; path: string; original_name: string; size: number; mime: string }
}

/**
 * Enterprise file upload helper.
 *
 * Usage:
 *   const url = await uploadService.upload(file)
 *   const avatarUrl = await uploadService.uploadAvatar(file)
 */
export const uploadService = {
  /** Upload any image file to /api/upload. Returns the full public URL. */
  async upload(file: File): Promise<string> {
    assertAllowedImage(file)
    const formData = new FormData()
    formData.append("file", file)
    const res = await api.post<UploadResponse>("/api/upload", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    })
    return res.data.data.url
  },

  /** Upload an avatar to /api/upload/avatar. Returns the full public URL. */
  async uploadAvatar(file: File): Promise<string> {
    assertAllowedImage(file)
    const formData = new FormData()
    formData.append("avatar", file)
    const res = await api.post<UploadResponse>("/api/upload/avatar", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    })
    return res.data.data.url
  },
}
