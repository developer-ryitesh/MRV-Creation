import { SliderGallary } from '@/shared/components'
import React from 'react'
import { ReactImageGalleryItem } from 'react-image-gallery';

const images:ReactImageGalleryItem[] = [
  {
    original: "https://picsum.photos/id/1018/1000/600/",
    thumbnail: "https://picsum.photos/id/1018/250/150/",
  },
  {
    original: "https://picsum.photos/id/1015/1000/600/",
    thumbnail: "https://picsum.photos/id/1015/250/150/",
  },
  {
    original: "https://picsum.photos/id/1019/1000/600/",
    thumbnail: "https://picsum.photos/id/1019/250/150/",
  },
];

export default function Page() {
  return (
    <SliderGallary items={images}/>
  )
}
