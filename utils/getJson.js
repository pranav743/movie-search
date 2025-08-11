export async function getJSON(url) {
  try {
    const res = await fetch(url, { headers: { Accept: "application.json" } });
    if (!res.ok) throw new Error("Request Failed");
    return await res.json();
  } catch {
    throw new Error("request failed");
  }
}
