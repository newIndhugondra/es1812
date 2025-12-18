import { NgModule } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { DataComponent } from './data/data.component';
import { FormsModule } from '@angular/forms';
import { ProductCardComponent } from './product-card/product-card.component';
import { Data2Component } from './data2/data2.component';
import { AsyncComponent } from './async/async.component';
import { ApiclientComponent } from './apiclient/apiclient.component';

import { provideHttpClient } from '@angular/common/http';
import { FormComponent } from './form/form.component';
import { ReactiveFormsModule } from '@angular/forms';
import { FormbuilderComponent } from './formbuilder/FormBuilder.component';
import { BootComponent } from './boot/boot.component';
//import { FormbuilderComponent } from './formbuilder/formbuilder.component';

@NgModule({
  declarations: [
    AppComponent,
    DataComponent,
    ProductCardComponent,
    Data2Component,
    AsyncComponent,
    ApiclientComponent,
    FormComponent,
    FormbuilderComponent,
    BootComponent,
    
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ReactiveFormsModule,
    FormsModule
  ],
  providers: [provideClientHydration(),provideHttpClient()],
  bootstrap: [AppComponent]
})
export class AppModule { }
