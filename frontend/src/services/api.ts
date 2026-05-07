export const generateImage = async (prompt: string) => {
  const res = await fetch("http://localhost:3000/api/generate-image", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ prompt }),
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.message || `Server error: ${res.status}`);
  }

  return res.json();
};