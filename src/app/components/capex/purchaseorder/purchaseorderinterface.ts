import { Purchaseorder } from "./purchaseorder"

export interface purchaseOrderCreateDTO{
    poId:number,
    poCode:string,
    purchaseRequisitionId:number,
    quotationId:number,
    vendorId:number,
    vendorCode:string,
    requestedBy:number,
    requiredTillDate:Date|null,
    orderDate:Date|null,
    approvalStatus:string,
    amount:number,
    approvedBy:number,
    approveAt:Date|null,
    isActive:number,
    createdAt:Date|null,
    modifiedAt:Date|null,
    createdBy:number,
    modifiedBy:number
}

export interface purchaseOrderUpdateDTO extends purchaseOrderCreateDTO{

}

export interface purchaseOrderItem{
    poId:number,
    poCode:string,
    purchaseRequisitionId:number,
    quotationId:number,
    vendorId:number,
    vendorCode:string,
    requestedBy:number,
    requiredTillDate:Date|null,
    orderDate:Date|null,
    approvalStatus:string,
    amount:number,
    approvedBy:number,
    approveAt:Date|null,
    isActive:number,
    createdAt:Date|null,
    modifiedAt:Date|null,
    createdBy:number,
    modifiedBy:number
}

export interface purchaseOrderResponse{
    success:boolean,
    message:string,
    data:purchaseOrderItem[],
    metadata:any,
    totalNumberRecord:number,
    error:any
}