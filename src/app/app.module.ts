import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { FormsModule } from '@angular/forms';
import { ProductListComponentComponent } from './components/product-list-component/product-list-component.component';
import { ProductFormComponentComponent } from './components/product-form-component/product-form-component.component';

@NgModule({
  declarations: [
    AppComponent,
    ProductListComponentComponent,
    ProductFormComponentComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
