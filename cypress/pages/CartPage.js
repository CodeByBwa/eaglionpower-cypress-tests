class CartPage {
  // Selectors
  get cartEmpty() {
    return cy.get(".cart-empty");
  }

  get cartItems() {
    return cy.get(".cart-item");
  }

  // Actions
  visit() {
    cy.visit("/cart");
  }

  // Assertions
  verifyCartIsEmpty() {
    this.cartEmpty.should("exist");
  }

  verifyCartNotEmpty() {
    this.cartEmpty.should("not.exist");
  }

  verifyCartPage() {
    cy.url().should("include", "/cart");
  }
}

export default new CartPage();
