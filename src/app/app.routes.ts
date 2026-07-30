import { Routes } from '@angular/router';
import { MainLayout } from './layouts/main-layout/main-layout';
import { Test } from './components/test/test';
import { Accountmaster } from './components/master/accountmaster/accountmaster';
import { Payment } from './components/payment/payment/payment';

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
        path:'payment',
        component:Payment
      }
    ]
  }
];
