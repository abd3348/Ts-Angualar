import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Product } from '../models/product.model';

@Injectable({
    providedIn:'root'
})
export class ProductService {
    products: Product[] = [
        {
            id: 1,
            name: 'iPhone 13',
            description: 'Smartphone with a 6.1-inch display and a dual camera.',
            price: 500,
            category: 'electronic',
            image: 'assets/images/iphone-13.jpg',
            isAvailable: true,
            discount: 0,
        },
        {
            id: 2,
            name: 'Samsung Galaxy A55',
            description: 'Android phone with a large display and a 5,000 mAh battery.',
            price: 350,
            category: 'electronic',
            image: 'assets/images/galaxy-a55.jpg',
            isAvailable: true,
            discount: 10,
        },
        {
            id: 3,
            name: 'Lenovo IdeaPad',
            description: 'Lightweight laptop for studying and everyday work.',
            price: 620,
            category: 'computers',
            image: 'assets/images/lenovo-ideapad.jpg',
            isAvailable: true,
            discount: 15,
        },
        {
            id: 4,
            name: 'Wireless Headphones',
            description: 'Bluetooth headphones with soft ear cushions.',
            price: 65,
            category: 'audio',
            image: 'assets/images/headphones.jpg',
            isAvailable: false,
            discount: 0,
        },
        {
            id: 5,
            name: 'Mechanical Keyboard',
            description: 'Backlit keyboard with tactile switches.',
            price: 55,
            category: 'accessories',
            image: 'assets/images/keyboard.jpg',
            isAvailable: true,
            discount: 5,
        },
        {
            id: 6,
            name: 'Smart Watch',
            description: 'Tracks daily steps, workouts, and heart rate.',
            price: 110,
            category: 'wearables',
            image: 'assets/images/smartwatch.jpg',
            isAvailable: true,
            discount: 20,
        },
        {
            id: 7,
            name: '27-inch Monitor',
            description: 'Full HD monitor for browsing, studying, and office work.',
            price: 180,
            category: 'computers',
            image: 'assets/images/monitor.jpg',
            isAvailable: false,
            discount: 0,
        },
        {
            id: 8,
            name: 'Bluetooth Speaker',
            description: 'Portable wireless speaker with USB-C charging.',
            price: 45,
            category: 'audio',
            image: 'assets/images/bluetooth-speaker.jpg',
            isAvailable: false,
            discount: 0,
        },
    ]

    getProducts():Product[]{
        return this.products;
    }

    getProductsObservable(): Observable<Product[]> {
        return of(this.products);
    }

    getProductCount(): Observable<{ total: number; available: number }> {
        return of({
            total: this.products.length,
            available: this.products.filter(product => product.isAvailable).length,
        });
    }

    getProductById(id: number):Product|undefined{
        return this.products.find(p => p.id ===id);
    }

    addProduct(product: Product):boolean{
        if(this.getProductById(product.id)){
            return false
        }
        this.products.push(product)
        return true;
    }

    updateProduct(id: number, updatedProduct: Product):boolean{
        const index=this.products.findIndex(p => p.id === id);
        if(index == -1){
            return false;
        }

        this.products[index]={...updatedProduct,id};
        return true;
    }

    deleteProduct(id: number):boolean{
        const index=this.products.findIndex(p => p.id === id);
        if(index == -1){
            return false;
        }

        this.products.splice(index,1);
        return true;
    }
}
