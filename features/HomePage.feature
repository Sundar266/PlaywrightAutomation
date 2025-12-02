Feature: Add a product
    
    @Smoke @LoggedIn
    Scenario: Add a single product to the cart
        Given User is in the application home page
        When User adds a desired product by clicking add button
        Then User should be able to see the product has been added successfully

    @Regression @LoggedIn
    Scenario: Add multiple products to the cart
        Given User is in the application home page
        When User adds all desired product by clicking respective add buttons
        Then User should be able to see all the products have been added successfully