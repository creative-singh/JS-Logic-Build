// Question Link: https://leetcode.com/problems/apply-discount-every-n-orders/
// 1357. Apply Discount Every n Orders

class Cashier {
    price: Map<number, number>; customers: number;
    
    constructor(private n: number, private discount: number, products: number[], prices: number[]) {
        this.price = new Map(products.map((id, i) => [id, prices[i]]));
        this.customers = 0;
    }

    getBill(product: number[], amount: number[]): number {
        this.customers++;
        const bill = product.reduce((sum, id, j) => sum + this.price.get(id) * amount[j], 0);

        if (this.customers % this.n === 0) {
            return bill * (100 - this.discount) / 100;
        }
        return bill;
    }
}
