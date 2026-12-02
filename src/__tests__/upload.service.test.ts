import { describe, it, expect, vi, beforeEach } from "vitest";

vi.mock("~/services/api", () => ({
  default: { post: vi.fn(), get: vi.fn() },
}));

import api from "~/services/api";
import { uploadService, assertAllowedImage } from "~/services/upload.service";

const mockPost = vi.mocked(api.post);

function file(name: string, type: string): File {
  return new File(["x"], name, { type });
}

describe("upload.service image allowlist (core 1.6.2: SVG removed server-side)", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockPost.mockResolvedValue({ data: { data: { url: "https://cdn.example.com/u/a.png" } } });
  });

  it.each(["photo.jpg", "photo.jpeg", "photo.png", "photo.gif", "photo.webp", "PHOTO.PNG"])(
    "accepts %s and posts it to /api/upload",
    async (name) => {
      const url = await uploadService.upload(file(name, "image/png"));
      expect(url).toBe("https://cdn.example.com/u/a.png");
      expect(mockPost).toHaveBeenCalledWith(
        "/api/upload",
        expect.any(FormData),
        expect.objectContaining({ headers: { "Content-Type": "multipart/form-data" } }),
      );
    },
  );

  it("rejects an SVG before any request is made", async () => {
    await expect(uploadService.upload(file("logo.svg", "image/svg+xml"))).rejects.toThrow(
      "File type 'svg' not allowed",
    );
    expect(mockPost).not.toHaveBeenCalled();
  });

  it("rejects an SVG avatar before any request is made", async () => {
    await expect(uploadService.uploadAvatar(file("avatar.svg", "image/svg+xml"))).rejects.toThrow(
      "File type 'svg' not allowed",
    );
    expect(mockPost).not.toHaveBeenCalled();
  });

  it("assertAllowedImage names the allowed types", () => {
    expect(() => assertAllowedImage(file("x.svg", "image/svg+xml"))).toThrow("jpg, jpeg, png, gif, webp");
  });
});
