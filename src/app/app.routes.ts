import { Routes } from '@angular/router';
import { MainLayout } from './layouts/main-layout/main-layout';
import { Test } from './components/test/test';
import { Capexrequest } from './components/capex/capexrequest/capexrequest';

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
        path: 'capex',
        component: Capexrequest
      }      
    ]
  }
];
