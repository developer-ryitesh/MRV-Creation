import React from 'react'
import CategoryEditView from './(index)/edit-category.view'
import { PageProps } from '@/types'

type Props = PageProps<{id:string}>

export default async function CategoryEditPage ({params}:Props) {
  const {id} = await params 
  return (
    <CategoryEditView id={id}/>
  )
}
