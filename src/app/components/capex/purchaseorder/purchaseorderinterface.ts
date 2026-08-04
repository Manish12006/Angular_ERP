export interface purchaseorderCreateDTO
{
  poCode: string,
  purchaseRequisitionId: number,
  quotationId: number,
  vendorId: number,
  status: string
}
export interface purchaseorderUpdateDTO extends purchaseorderCreateDTO
{
  POId: number;
}
export interface purchaseorderDTO
{
  POId: number,
  poCode: string,
  purchaseRequisitionId: number,
  quotationId: number,
  vendorId: number,
  status: string
}
export interface purchaseorderResponse
{
  success: boolean, 
  message: string,
  data: purchaseorderDTO[],
  metadata: any,
  totalNumberRecord: number,
  error: any
}
  