import { NextResponse } from "next/server"
import { getVkPhotos, getBestPhotoUrl } from "@/lib/vk"

export async function GET() {
  const photos = await getVkPhotos()

  const formatted = photos.map((photo) => ({
    id: photo.id,
    url: getBestPhotoUrl(photo),
    text: photo.text || "",
  }))

  return NextResponse.json(formatted)
}
