
const API_BASE_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000/api"
).replace(/\/api\/?$/, "");

export const getImageUrl = (imagePath) => {
  if (!imagePath) return "";

  // External image URLs
  if (
    /^https?:\/\//i.test(imagePath) &&
    !/localhost|127\.0\.0\.1/i.test(imagePath)
  ) {
    return imagePath;
  }

  // Remove old localhost URL if saved in database
  const path = imagePath.replace(
    /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?/i,
    ""
  );

  return `${API_BASE_URL}${path.startsWith("/") ? "" : "/"}${path}`;
};
