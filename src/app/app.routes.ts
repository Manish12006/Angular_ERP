import { Routes } from '@angular/router';

import { MainLayout } from './layouts/main-layout/main-layout';

import { Test } from './components/test/test';

import { Accountmaster } from './components/master/accountmaster/accountmaster';

import { Capexrequest } from './components/capex/capexrequest/capexrequest';

import { Notificationlogs } from './components/notificationlogs/notificationlogs';

import { Auditlogs } from './components/auditlogs/auditlogs';

import { Approvallogs } from './components/approvallogs/approvallogs';

import { Useractivitylogs } from './components/useractivitylogs/useractivitylogs';

import { City } from './components/master/city/city';

import { Country } from './components/master/country/country';

import { State } from './components/master/state/state';

import { Currency } from './components/master/currency/currency';



export const routes: Routes = [

{
  path:'',
  component:MainLayout,

  children:[


    {
      path:'',
      component:Test
    },


    {
      path:'accountmaster',
      component:Accountmaster
    },


    {
      path:'capex',
      component:Capexrequest
    },


    {
      path:'notificationlogs',
      component:Notificationlogs
    },


    {
      path:'auditlogs',
      component:Auditlogs
    },


    {
      path:'approvallogs',
      component:Approvallogs
    },


    {
      path:'useractivitylogs',
      component:Useractivitylogs
    },


    {
      path:'city',
      component:City
    },


    {
      path:'country',
      component:Country
    },


    {
      path:'state',
      component:State
    },


    {
      path:'currency',
      component:Currency
    },


    // Default route inside layout

    {
      path:'**',
      redirectTo:''
    }


  ]

},


// If URL is wrong

{
  path:'**',
  redirectTo:''
}


];