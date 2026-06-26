import { Component } from '@angular/core';
import { Product } from '../model/product.model';
import { ProductService } from '../services/product.service';

@Component({
  selector: 'app-products',
  imports: [],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css',
  standalone:true
})
export class ProductsComponent {
 products! :Array<Product>;
 // products : any;
  constructor(private  productServie : ProductService){}

  ngOnInit(): void {
    this.getAllProducts()
  }

  getAllProducts() {

    // this.products = this.product.getAllProducts();
    this.productServie.getAllProducts().subscribe(
      { next : (resp:any) => {
        this.products = resp;
        },
        error : (error:any) => {
        console.log(error);
        },
      }
    );
  }

  handleDelete(product: any)  {
    let v=confirm("Are you sure you want to delete this product?");
    if (v == true) {
       this.productServie.deleteProduct(product).subscribe({next: (resp:any) => {
           this.getAllProducts();
         },
         error: (error:any) => {
           console.log(error);
         }});
    }


  }

}
