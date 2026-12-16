import { PageProps } from '@/types'
import React from 'react'
import CmsSingleView from './(index)/single-cms.view'

type Props =  PageProps<{id:string}>

export default async function CmsSinglePage({params}:Props) {
   const {id} = await params
  return (
    <CmsSingleView id={id} />
  )
}
