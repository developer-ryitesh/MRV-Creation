import { PageProps } from '@/types'
import React from 'react'
import SingleCouponView from './(index)/single-coupon.view'

type Props = PageProps<{id:string}>
export default  async function SingleCouponPage({params}:Props) {
   const {id}  = await params
   
  return (
    <SingleCouponView id={id}/>
  )
}
