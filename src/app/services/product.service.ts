import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  constructor(private http: HttpClient) { }

   getAllProducts() {
    // return this.products;
    return this.http.get("http://localhost:8085/product");
  }
  deleteProduct(product: any) {
    // this.products = this.products.filter((p:any)=>p.id !=product.id);
    return this.http.delete("http://localhost:8085/product/" + product.id);
  }
}
