import HomePage from "../pages/HomePage";
import ProductPage from "../pages/ProductPage";
import CartPage from "../pages/CartPage";

// Ignorer les erreurs JS du site
Cypress.on("uncaught:exception", () => {
  return false;
});

describe("Eaglion Power - Tests E2E", () => {
  // ✅ SECTION 1 - Page d'accueil
  describe("Page d'accueil", () => {
    beforeEach(() => {
      HomePage.visit();
    });

    it("la page d'accueil se charge correctement", () => {
      cy.title().should("include", "Eaglion");
      cy.url().should("include", "eaglionpower.com");
    });

    it("affiche la bannière livraison gratuite", () => {
      HomePage.verifyFreeShippingBanner();
    });

    it("affiche le logo", () => {
      HomePage.logo.should("be.visible");
    });

    it("le lien panier est visible", () => {
      HomePage.cartIcon.should("exist");
    });
  });

  // ✅ SECTION 2 - Catalogue
  describe("Catalogue produits", () => {
    it("accède à la collection T-shirts", () => {
      cy.visit("/collections/motivational-tshirt");
      cy.url().should("include", "motivational-tshirt");
      cy.get("body").should("be.visible");
    });

    it("affiche des produits dans le catalogue", () => {
      cy.visit("/collections/motivational-tshirt");
      cy.get('a[href*="/products/"]').should("have.length.greaterThan", 0);
    });
  });

  // ✅ SECTION 3 - Fiche produit
  describe("Fiche produit", () => {
    beforeEach(() => {
      ProductPage.visit("/products/eagle-precision-over-noise-sweatshirt");
    });

    it("affiche le titre du produit", () => {
      ProductPage.productTitle.should("be.visible");
    });

    it("affiche le prix du produit", () => {
      ProductPage.productPrice.should("be.visible");
    });

    it("le bouton Add to cart existe", () => {
      ProductPage.addToCartButton.should("exist");
    });
  });

  // ✅ SECTION 4 - Panier
  describe("Panier", () => {
    it("le panier est vide par défaut", () => {
      CartPage.visit();
      CartPage.verifyCartIsEmpty();
    });

    it("ajoute un produit au panier", () => {
      cy.visit("/products/eagle-precision-over-noise-sweatshirt");
      cy.contains("Add to cart").first().click();
      cy.wait(2000);
      cy.visit("/cart");
      CartPage.verifyCartNotEmpty();
    });
  });

  // ✅ SECTION 5 - Navigation
  describe("Navigation", () => {
    beforeEach(() => {
      HomePage.visit();
    });

    it("navigue vers la collection Hoodies", () => {
      cy.visit("/collections/focus-zone-hoodie");
      cy.url().should("include", "focus-zone-hoodie");
      cy.get("body").should("be.visible");
    });

    it("navigue vers la collection Mugs", () => {
      cy.visit("/collections/motivational-mug");
      cy.url().should("include", "motivational-mug");
      cy.get("body").should("be.visible");
    });

    it("le logo redirige vers la page d'accueil", () => {
      cy.visit("/collections/motivational-tshirt");
      HomePage.logo.click();
      cy.url().should("include", "eaglionpower.com");
    });
  });
});
