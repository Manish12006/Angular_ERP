export interface POItemCreatedRequestDTO {
  success: any
  message: string
  poId: number,
  prItemId: number,
  quotationItemId: number,
  itemName: string,
  itemDescription: string,
  quantity: number,
  unitOfMaterial: string,
  unitPrice: number,
  taxPercentage: number,
  lineTotal: number,
  itemStatus: string
}

export interface POItemUpdateRequestDTO extends POItemCreatedRequestDTO {
  POItemId : number
}

export interface POItem {
POId: any
  POItemId : number,
  poId: number,
  prItemId: number,
  quotationItemId: number,
  itemName: string,
  itemDescription: string,
  quantity: number,
  unitOfMaterial: string,
  unitPrice: number,
  taxPercentage: number,
  lineTotal: number,
  itemStatus: string
}

export interface POItemResponseDTO {
  success: boolean,
    message: string,
    data: any,
    metadata: any,
    totalNumberRecord: number,
    error: any
}
