export interface AssetsCreatedRequestDTO{
  assetCode: string,
  assetName: string,
  capexRequestId: number,
  purchaseOrderId: number,
  grnId: number,
  vendorId: number,
  departmentId: number,
  purchaseDate: string,
  purchaseCost: number,
  status: string
}

export interface AssetsUpdateRequestDTO extends AssetsCreatedRequestDTO{
  assetId: number
}

export interface AssetsItem{
  assetId: number,
  assetCode: string,
  assetName: string,
  capexRequestId: number,
  purchaseOrderId: number,
  grnId: number,
  vendorId: number,
  departmentId: number,
  purchaseDate: string | null,
  purchaseCost: number,
  status: string
}
export interface AssetsResponse{
  success: boolean,
  message: string,
  data: AssetsItem[],
  metadata: any,
  totalNumberRecord: number,
  error: any
}