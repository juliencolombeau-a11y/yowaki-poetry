import { describe, expect, it } from 'vitest'
import { cloudinaryImageUrl } from '../app/utils/cloudinary-url'

describe('cloudinaryImageUrl', () => {
  it('ajoute les transformations d’optimisation', () => {
    expect(cloudinaryImageUrl('https://res.cloudinary.com/demo/image/upload/v123/photo.jpg', 640))
      .toBe('https://res.cloudinary.com/demo/image/upload/f_auto,q_auto,c_limit,w_640/v123/photo.jpg')
  })

  it('conserve les transformations existantes', () => {
    expect(cloudinaryImageUrl('https://res.cloudinary.com/demo/image/upload/c_crop,w_1920/v1/photo.png', 480))
      .toBe('https://res.cloudinary.com/demo/image/upload/f_auto,q_auto,c_limit,w_480/c_crop,w_1920/v1/photo.png')
  })

  it('renvoie les URLs non Cloudinary inchangées', () => {
    expect(cloudinaryImageUrl('https://example.com/photo.jpg', 320))
      .toBe('https://example.com/photo.jpg')
  })
})
