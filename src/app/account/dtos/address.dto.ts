import { ICustomerAddress } from "../types/user-address.type";

export interface UpdateUserDetailsDTO {
   fullName: string;
}

export interface CheckShippingAddressDTO {
   country: string;
   province: string;
}

export type CreateAddressDTO = ICustomerAddress;
