import { eq } from 'drizzle-orm'
import { db, schema } from 'hub:db'
import { requireAdmin } from '../../../utils/auth'
import { deleteFromCloudinary } from '../../../utils/cloudinary'

export default defineEventHandler(async (event) => {
  await requireAdmin(event)

  const id = Number(getRouterParam(event, 'id'))
  if (!Number.isInteger(id) || id <= 0) {
    throw createError({ statusCode: 400, statusMessage: 'Identifiant de poème invalide.' })
  }

  const [poem] = await db
    .select({ id: schema.poems.id })
    .from(schema.poems)
    .where(eq(schema.poems.id, id))
    .limit(1)

  if (!poem) {
    throw createError({ statusCode: 404, statusMessage: 'Poème introuvable.' })
  }

  const mediaRows = await db
    .select({
      publicId: schema.media.cloudinaryPublicId,
      kind: schema.media.kind,
    })
    .from(schema.media)
    .where(eq(schema.media.poemId, id))

  await db.delete(schema.poems).where(eq(schema.poems.id, id))

  const config = useRuntimeConfig(event)
  await Promise.all(
    mediaRows
      .filter((item): item is { publicId: string, kind: 'image' | 'pdf' } => Boolean(item.publicId))
      .map(async (item) => {
        try {
          await deleteFromCloudinary(
            item.publicId,
            item.kind === 'image' ? 'image' : 'raw',
            {
              cloudName: config.public.cloudinaryCloudName,
              apiKey: config.cloudinaryApiKey,
              apiSecret: config.cloudinaryApiSecret,
            },
          )
        }
        catch (error) {
          console.error(`Suppression Cloudinary impossible pour ${item.publicId}.`, error)
        }
      }),
  )

  return { success: true }
})
