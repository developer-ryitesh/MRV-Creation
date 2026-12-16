export interface ICreateShipmentDTO {
    orderId:string,
    trackingNumber:string,
    carrier:string
}

export interface IUpdateShipmentDTO{
    id:string
    orderId:string,
    trackingNumber:string,
    carrier:string
}