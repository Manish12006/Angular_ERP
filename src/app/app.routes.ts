import { Routes } from '@angular/router';
import { MainLayout } from './layouts/main-layout/main-layout';
import { Test } from './components/test/test';
import { Accountmaster } from './components/master/accountmaster/accountmaster';
import { Purchaseorder } from './components/capex/purchaseorder/purchaseorder';
import { Grn } from './components/capex/grn/grn';
import { Assetscomponent } from './components/capex/assetscomponent/assetscomponent';
import { PurchaseOrderItem } from './components/capex/purchase-order-item/purchase-order-item';


export const routes: Routes = [
  {
    path: '',
    component: MainLayout,
    children: [
      {
        path: '',
        component: Test
      },
      {
        path: 'accountmaster',
        component: Accountmaster
      },
  
      {
        path: 'grn',
        component: Grn
      },

      {
        path: 'po',
        component: Purchaseorder
      },
      {
        path:'assets',
        component:Assetscomponent
      },
      {
        path:'poi',
        component:PurchaseOrderItem
      },
      
    ]
  }
];
