"use client";
import React from "react";
import "react-image-gallery/styles/css/image-gallery.css";
import ImageGallary, { ReactImageGalleryProps } from "react-image-gallery";

type Props = ReactImageGalleryProps & {};
export function SliderGallary({ ...props }: Props) {
   return <ImageGallary {...props} />;
}
