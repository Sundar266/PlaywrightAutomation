Feature: Login application
    ## npx cucumber-js -> To run the feature file
    ## npx cucumber-js --tags "@Smoke" --exit -> To run the feature file with tags and exit the scenario
    ## BROWSER=firefox npx cucumber-js -> To run with differeent browser
    ## npx cucumber-js features/LoginPage.feature --parallel 2 --exit --format html:cucumber-report.html -> To run scenarios parallely twice and geenrate report
    ## npx cucumber-js features/LoginPage.feature --retry 1 --exit --format html:cucumber-report.html -> Retry once if failed

    @Smoke
    Scenario: Login into the application with valid credentilas
        Given User is in the application login page
        When User provides the corret username and password and click login button
        Then User should be landing inside the application home page

    @Negative
    Scenario: Login into the application with invalid credentials
        Given User is in the application login page
        When User provides invalid username "invalid@example.com" and password "wrongpass"
        Then User should see a login error message