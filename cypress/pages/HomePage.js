class HomePage {
  visit() {
    cy.visit("/");
  }

  // Sélecteurs
  get logo() {
    return cy.get('img[alt="Eaglion Power"]');
  }
  get cartIcon() {
    return cy.get('a[href="/cart"]');
  }
  get navMenu() {
    return cy.get("nav");
  }

  // Actions
  clickCollection(collectionName) {
    cy.contains(collectionName).click();
  }

  verifyHeroSection() {
    cy.get("body").should("be.visible");
    cy.title().should("include", "Eaglion");
  }

  verifyFreeShippingBanner() {
    cy.contains("Free Shipping").should("be.visible");
  }
}

export default new HomePage();
