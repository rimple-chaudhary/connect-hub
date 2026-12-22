export const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";

/** Uploads images and returns their public URLs. */
export async function uploadImages(files) {
  const formData = new FormData();
  files.forEach((file) => formData.append("files", file));

  const response = await fetch(`${API_URL}/upload`, { method: "POST", body: formData });
  const body = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(body.error || "Upload failed");

  return body.uploadedFiles.map(({ path }) => `${API_URL}${path}`);
}
