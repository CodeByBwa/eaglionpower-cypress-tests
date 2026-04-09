class ProductPage {
  visit(productUrl) {
    cy.visit(productUrl);
  }

  // Sélecteurs
  get productTitle() {
    return cy.get("h1");
  }
  get productPrice() {
    return cy.get(".price");
  }
  get addToCartButton() {
    return cy.contains("Add to cart");
  }
  get cartCount() {
    return cy.get('a[href="/cart"]');
  }

  // Actions
  addToCart() {
    this.addToCartButton.first().click();
  }

  verifyProductDetails() {
    this.productTitle.should("be.visible");
    this.productPrice.should("be.visible");
    this.addToCartButton.should("exist");
  }
}

export default new ProductPage();
