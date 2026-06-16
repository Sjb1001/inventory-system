import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { InventoryListComponent } from './inventory/inventory-list/inventory-list.component';
import { InventoryFormComponent } from './inventory/inventory-form/inventory-form.component';


const routes: Routes = [
  { path: 'list', component: InventoryListComponent },
  { path: '', component: InventoryFormComponent },
  { path: 'edit/:id', component: InventoryFormComponent },
  { path: 'form', component: InventoryFormComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
