export interface grnCreateDTO
{
  
  grnCode: string,
  poId: number,
  vendorId: number,
  receivedDate: Date,
  receivedBy: number,
  qualityCheckStatus: string,
  qualityCheckedBy: number,
  grnStatus: string,
  remarks: string
}
export interface grnUpdateDTO extends grnCreateDTO
{
  grnId: number
}
export interface grnItemDTO
{
  grnId: number,
  grnCode: string,
  poId: number,
  vendorId: number,
  receivedDate: Date,
  receivedBy: number,
  qualityCheckStatus: string,
  qualityCheckedBy: number,
  grnStatus: string,
  remarks: string
}
export interface grnResponse
{
  success: boolean,
  message: string,
  data: grnItemDTO[],
  metadata: any,
  totalNumberRecord: number,
  error: any
}