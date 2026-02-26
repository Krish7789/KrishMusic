import { Song } from "../types/song";

const BASE_URL = "https://saavn.sumit.co/api";

const decodeHtml = (text: string) =>
  text?.replace(/&quot;/g, '"').replace(/&#039;/g, "'") || "";

const getImage = (images: any[]) => {
  if (!images || images.length === 0) return "";

  const high =
    images.find((img) => img.quality === "500x500") ||
    images.find((img) => img.quality === "150x150") ||
    images[0];

  return high.link || high.url || "";
};

export const searchSongs = async (
  query: string,
  page: number
): Promise<Song[]> => {
  try {
    const response = await fetch(
      `https://saavn.sumit.co/api/search/songs?query=${query}&page=${page}&limit=20`
    );

    const json = await response.json();

    return json.data.results.map((item: any) => {
      const image =
        item.image?.find((img: any) => img.quality === "500x500")?.url ||
        item.image?.[0]?.url ||
        "";

      const artists =
        item.artists?.primary
          ?.map((artist: any) => artist.name)
          .join(", ") || "";

      return {
        id: item.id,
        name: item.name,
        duration: Number(item.duration),
        language: item.language,
        image,
        url: "", 
        artists,
      };
    });
  } catch (error) {
    console.log("Search failed:", error);
    return [];
  }
};
export const getSongById = async (id: string): Promise<string | null> => {
  try {
    const response = await fetch(`${BASE_URL}/songs/${id}`);
    const json = await response.json();

    const song = json.data?.[0];

    if (!song?.downloadUrl) return null;

    const best =
      song.downloadUrl.find((d: any) => d.quality === "320kbps") ||
      song.downloadUrl.find((d: any) => d.quality === "160kbps") ||
      song.downloadUrl[0];

    return best?.url || best?.link || null;
  } catch (error) {
    console.log("Get song failed:", error);
    return null;
  }
};