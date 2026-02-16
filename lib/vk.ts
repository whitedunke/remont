export type VkPhoto = {
  id: number
  album_id: number
  owner_id: number
  text: string
  sizes: { type: string; url: string; width: number; height: number }[]
}

const VK_OWNER_ID = -190644485
const VK_ALBUM_ID = 269419959

let cachedPhotos: VkPhoto[] | null = null
let cacheTime = 0
const CACHE_DURATION = 60 * 60 * 1000 // 1 hour

export async function getVkPhotos(): Promise<VkPhoto[]> {
  const now = Date.now()
  if (cachedPhotos && now - cacheTime < CACHE_DURATION) {
    return cachedPhotos
  }

  const token = process.env.VK_SERVICE_TOKEN
  if (!token) {
    return []
  }

  try {
    const url = `https://api.vk.com/method/photos.get?owner_id=${VK_OWNER_ID}&album_id=${VK_ALBUM_ID}&access_token=${token}&v=5.199&count=50&photo_sizes=1`
    const res = await fetch(url, { next: { revalidate: 3600 } })
    const data = await res.json()

    if (data.response?.items) {
      cachedPhotos = data.response.items
      cacheTime = now
      return data.response.items
    }
    return []
  } catch {
    return []
  }
}

export function getBestPhotoUrl(photo: VkPhoto): string {
  if (!photo.sizes || photo.sizes.length === 0) {
    return "/placeholder.svg?height=400&width=600"
  }
  const preferred = ["w", "z", "y", "x", "m", "s"]
  for (const type of preferred) {
    const size = photo.sizes.find((s) => s.type === type)
    if (size) return size.url
  }
  return photo.sizes[photo.sizes.length - 1].url
}
