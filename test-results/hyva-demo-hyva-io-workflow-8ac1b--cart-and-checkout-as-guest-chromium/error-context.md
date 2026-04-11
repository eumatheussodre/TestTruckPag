# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: hyva.spec.js >> demo.hyva.io workflow >> add product to cart and checkout as guest
- Location: tests\hyva.spec.js:52:3

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('text=Shopping Cart, Cart, Your bag')
Expected: visible
Timeout: 15000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 15000ms
  - waiting for locator('text=Shopping Cart, Cart, Your bag')

```

# Page snapshot

```yaml
- generic [ref=e2]:
  - banner [ref=e3]:
    - link "Skip to Content" [ref=e4] [cursor=pointer]:
      - /url: "#contentarea"
    - generic [ref=e5]:
      - generic [ref=e6]:
        - link "Go to Home page" [ref=e8] [cursor=pointer]:
          - /url: https://demo.hyva.io/default/
          - img "Store logo" [ref=e9]
        - navigation "Main menu" [ref=e12]:
          - list [ref=e13]:
            - listitem [ref=e14]:
              - link "What's New" [ref=e16] [cursor=pointer]:
                - /url: https://demo.hyva.io/default/what-is-new.html
            - listitem [ref=e17]:
              - generic [ref=e18]:
                - link "Women" [ref=e19] [cursor=pointer]:
                  - /url: https://demo.hyva.io/default/women.html
                - button "Show submenu for Women category" [ref=e20] [cursor=pointer]:
                  - img [ref=e21]
                  - generic [ref=e23]: Show submenu for Women category
            - listitem [ref=e24]:
              - generic [ref=e25]:
                - link "Men" [ref=e26] [cursor=pointer]:
                  - /url: https://demo.hyva.io/default/men.html
                - button "Show submenu for Men category" [ref=e27] [cursor=pointer]:
                  - img [ref=e28]
                  - generic [ref=e30]: Show submenu for Men category
            - listitem [ref=e31]:
              - generic [ref=e32]:
                - link "Gear" [ref=e33] [cursor=pointer]:
                  - /url: https://demo.hyva.io/default/gear.html
                - button "Show submenu for Gear category" [ref=e34] [cursor=pointer]:
                  - img [ref=e35]
                  - generic [ref=e37]: Show submenu for Gear category
            - listitem [ref=e38]:
              - generic [ref=e39]:
                - link "Training" [ref=e40] [cursor=pointer]:
                  - /url: https://demo.hyva.io/default/training.html
                - button "Show submenu for Training category" [ref=e41] [cursor=pointer]:
                  - img [ref=e42]
                  - generic [ref=e44]: Show submenu for Training category
            - listitem [ref=e45]:
              - link "Sale" [ref=e47] [cursor=pointer]:
                - /url: https://demo.hyva.io/default/sale.html
        - generic [ref=e48]:
          - button "Toggle search form" [ref=e49] [cursor=pointer]:
            - img [ref=e50]
          - button "My Account" [ref=e54] [cursor=pointer]:
            - img [ref=e55]
          - button "Toggle minicart, 1 item" [ref=e58] [cursor=pointer]:
            - img [ref=e59]
            - generic [ref=e63]: "1"
      - text: Excl. Tax
  - main [ref=e64]:
    - generic:
      - alert
    - heading "Shopping Cart" [level=1] [ref=e66]
    - region "Shopping Cart" [ref=e69]:
      - generic [ref=e70]:
        - generic [ref=e71]:
          - heading "Summary" [level=2] [ref=e72]
          - generic [ref=e73]:
            - generic [ref=e74]:
              - group [ref=e75]:
                - generic "Apply Discount Code" [ref=e76] [cursor=pointer]:
                  - generic [ref=e77]:
                    - img [ref=e78]
                    - generic [ref=e81]: Apply Discount Code
                  - img [ref=e82]
              - group [ref=e84]:
                - generic "Estimate Shipping and Tax" [ref=e85] [cursor=pointer]:
                  - generic [ref=e86]:
                    - img [ref=e87]
                    - text: Estimate Shipping and Tax
                  - img [ref=e91]
                - option
                - option "Afghanistan"
                - option "Albania"
                - option "Algeria"
                - option "American Samoa"
                - option "Andorra"
                - option "Angola"
                - option "Anguilla"
                - option "Antarctica"
                - option "Antigua & Barbuda"
                - option "Argentina"
                - option "Armenia"
                - option "Aruba"
                - option "Australia"
                - option "Austria"
                - option "Azerbaijan"
                - option "Bahamas"
                - option "Bahrain"
                - option "Bangladesh"
                - option "Barbados"
                - option "Belarus"
                - option "Belgium"
                - option "Belize"
                - option "Benin"
                - option "Bermuda"
                - option "Bhutan"
                - option "Bolivia"
                - option "Bosnia & Herzegovina"
                - option "Botswana"
                - option "Bouvet Island"
                - option "Brazil"
                - option "British Indian Ocean Territory"
                - option "British Virgin Islands"
                - option "Brunei"
                - option "Bulgaria"
                - option "Burkina Faso"
                - option "Burundi"
                - option "Cambodia"
                - option "Cameroon"
                - option "Canada"
                - option "Cape Verde"
                - option "Caribbean Netherlands"
                - option "Cayman Islands"
                - option "Central African Republic"
                - option "Chad"
                - option "Chile"
                - option "China"
                - option "Christmas Island"
                - option "Cocos (Keeling) Islands"
                - option "Colombia"
                - option "Comoros"
                - option "Congo - Brazzaville"
                - option "Congo - Kinshasa"
                - option "Cook Islands"
                - option "Costa Rica"
                - option "Croatia"
                - option "Cuba"
                - option "Curaçao"
                - option "Cyprus"
                - option "Czechia"
                - option "Côte d’Ivoire"
                - option "Denmark"
                - option "Djibouti"
                - option "Dominica"
                - option "Dominican Republic"
                - option "Ecuador"
                - option "Egypt"
                - option "El Salvador"
                - option "Equatorial Guinea"
                - option "Eritrea"
                - option "Estonia"
                - option "Eswatini"
                - option "Ethiopia"
                - option "Falkland Islands"
                - option "Faroe Islands"
                - option "Fiji"
                - option "Finland"
                - option "France"
                - option "French Guiana"
                - option "French Polynesia"
                - option "French Southern Territories"
                - option "Gabon"
                - option "Gambia"
                - option "Georgia"
                - option "Germany"
                - option "Ghana"
                - option "Gibraltar"
                - option "Greece"
                - option "Greenland"
                - option "Grenada"
                - option "Guadeloupe"
                - option "Guam"
                - option "Guatemala"
                - option "Guernsey"
                - option "Guinea"
                - option "Guinea-Bissau"
                - option "Guyana"
                - option "Haiti"
                - option "Heard & McDonald Islands"
                - option "Honduras"
                - option "Hong Kong SAR China"
                - option "Hungary"
                - option "Iceland"
                - option "India"
                - option "Indonesia"
                - option "Iran"
                - option "Iraq"
                - option "Ireland"
                - option "Isle of Man"
                - option "Israel"
                - option "Italy"
                - option "Jamaica"
                - option "Japan"
                - option "Jersey"
                - option "Jordan"
                - option "Kazakhstan"
                - option "Kenya"
                - option "Kiribati"
                - option "Kosovo"
                - option "Kuwait"
                - option "Kyrgyzstan"
                - option "Laos"
                - option "Latvia"
                - option "Lebanon"
                - option "Lesotho"
                - option "Liberia"
                - option "Libya"
                - option "Liechtenstein"
                - option "Lithuania"
                - option "Luxembourg"
                - option "Macao SAR China"
                - option "Madagascar"
                - option "Malawi"
                - option "Malaysia"
                - option "Maldives"
                - option "Mali"
                - option "Malta"
                - option "Marshall Islands"
                - option "Martinique"
                - option "Mauritania"
                - option "Mauritius"
                - option "Mayotte"
                - option "Mexico"
                - option "Micronesia"
                - option "Moldova"
                - option "Monaco"
                - option "Mongolia"
                - option "Montenegro"
                - option "Montserrat"
                - option "Morocco"
                - option "Mozambique"
                - option "Myanmar (Burma)"
                - option "Namibia"
                - option "Nauru"
                - option "Nepal"
                - option "Netherlands"
                - option "New Caledonia"
                - option "New Zealand"
                - option "Nicaragua"
                - option "Niger"
                - option "Nigeria"
                - option "Niue"
                - option "Norfolk Island"
                - option "North Korea"
                - option "North Macedonia"
                - option "Northern Mariana Islands"
                - option "Norway"
                - option "Oman"
                - option "Pakistan"
                - option "Palau"
                - option "Palestinian Territories"
                - option "Panama"
                - option "Papua New Guinea"
                - option "Paraguay"
                - option "Peru"
                - option "Philippines"
                - option "Pitcairn Islands"
                - option "Poland"
                - option "Portugal"
                - option "Qatar"
                - option "Romania"
                - option "Russia"
                - option "Rwanda"
                - option "Réunion"
                - option "Samoa"
                - option "San Marino"
                - option "Saudi Arabia"
                - option "Senegal"
                - option "Serbia"
                - option "Seychelles"
                - option "Sierra Leone"
                - option "Singapore"
                - option "Sint Maarten"
                - option "Slovakia"
                - option "Slovenia"
                - option "Solomon Islands"
                - option "Somalia"
                - option "South Africa"
                - option "South Georgia & South Sandwich Islands"
                - option "South Korea"
                - option "Spain"
                - option "Sri Lanka"
                - option "St. Barthélemy"
                - option "St. Helena"
                - option "St. Kitts & Nevis"
                - option "St. Lucia"
                - option "St. Martin"
                - option "St. Pierre & Miquelon"
                - option "St. Vincent & Grenadines"
                - option "Sudan"
                - option "Suriname"
                - option "Svalbard & Jan Mayen"
                - option "Sweden"
                - option "Switzerland"
                - option "Syria"
                - option "São Tomé & Príncipe"
                - option "Taiwan"
                - option "Tajikistan"
                - option "Tanzania"
                - option "Thailand"
                - option "Timor-Leste"
                - option "Togo"
                - option "Tokelau"
                - option "Tonga"
                - option "Trinidad & Tobago"
                - option "Tunisia"
                - option "Turkey"
                - option "Turkmenistan"
                - option "Turks & Caicos Islands"
                - option "Tuvalu"
                - option "U.S. Outlying Islands"
                - option "U.S. Virgin Islands"
                - option "Uganda"
                - option "Ukraine"
                - option "United Arab Emirates"
                - option "United Kingdom"
                - option "United States" [selected]
                - option "Uruguay"
                - option "Uzbekistan"
                - option "Vanuatu"
                - option "Vatican City"
                - option "Venezuela"
                - option "Vietnam"
                - option "Wallis & Futuna"
                - option "Western Sahara"
                - option "Yemen"
                - option "Zambia"
                - option "Zimbabwe"
                - option "Åland Islands"
                - option "Please select a region, state or province." [selected]
                - option "Alabama"
                - option "Alaska"
                - option "American Samoa"
                - option "Arizona"
                - option "Arkansas"
                - option "Armed Forces Africa"
                - option "Armed Forces Americas"
                - option "Armed Forces Canada"
                - option "Armed Forces Europe"
                - option "Armed Forces Middle East"
                - option "Armed Forces Pacific"
                - option "California"
                - option "Colorado"
                - option "Connecticut"
                - option "Delaware"
                - option "District of Columbia"
                - option "Federated States Of Micronesia"
                - option "Florida"
                - option "Georgia"
                - option "Guam"
                - option "Hawaii"
                - option "Idaho"
                - option "Illinois"
                - option "Indiana"
                - option "Iowa"
                - option "Kansas"
                - option "Kentucky"
                - option "Louisiana"
                - option "Maine"
                - option "Marshall Islands"
                - option "Maryland"
                - option "Massachusetts"
                - option "Michigan"
                - option "Minnesota"
                - option "Mississippi"
                - option "Missouri"
                - option "Montana"
                - option "Nebraska"
                - option "Nevada"
                - option "New Hampshire"
                - option "New Jersey"
                - option "New Mexico"
                - option "New York"
                - option "North Carolina"
                - option "North Dakota"
                - option "Northern Mariana Islands"
                - option "Ohio"
                - option "Oklahoma"
                - option "Oregon"
                - option "Palau"
                - option "Pennsylvania"
                - option "Puerto Rico"
                - option "Rhode Island"
                - option "South Carolina"
                - option "South Dakota"
                - option "Tennessee"
                - option "Texas"
                - option "Utah"
                - option "Vermont"
                - option "Virgin Islands"
                - option "Virginia"
                - option "Washington"
                - option "West Virginia"
                - option "Wisconsin"
                - option "Wyoming"
            - generic [ref=e93]:
              - generic [ref=e95]:
                - generic [ref=e96]: Subtotal
                - generic [ref=e97]: €45.00
              - generic [ref=e99]:
                - generic [ref=e100]: Grand Total
                - generic [ref=e101]: €45.00
            - navigation "Go to Checkout" [ref=e102]:
              - list [ref=e103]:
                - listitem [ref=e104]:
                  - link "Proceed to Checkout" [ref=e105] [cursor=pointer]:
                    - /url: https://demo.hyva.io/default/checkout/
                - listitem [ref=e106]:
                  - generic [ref=e109] [cursor=pointer]: Buy with
            - generic [ref=e110]:
              - paragraph [ref=e111]:
                - text: This demo store features the
                - emphasis [ref=e112]: Hyvä Checkout
                - text: .
              - paragraph [ref=e113]: Hyvä Checkout is a stand-alone product.
              - paragraph [ref=e114]: Want to learn more?
              - link "Hyvä Checkout" [ref=e115] [cursor=pointer]:
                - /url: https://www.hyva.io/hyva-checkout.html
                - generic [ref=e116]: Hyvä Checkout
        - generic [ref=e118]:
          - group "Shopping Cart Items" [ref=e120]:
            - heading "Shopping Cart Items" [level=2] [ref=e122]
            - list [ref=e123]:
              - listitem [ref=e124]:
                - article [ref=e125]:
                  - link "Aim Analog Watch" [ref=e126] [cursor=pointer]:
                    - /url: https://demo.hyva.io/default/aim-analog-watch.html
                    - img "Aim Analog Watch" [ref=e127]
                  - generic [ref=e128]:
                    - generic [ref=e130]:
                      - heading "Aim Analog Watch" [level=3] [ref=e131]:
                        - link "Aim Analog Watch" [ref=e132] [cursor=pointer]:
                          - /url: https://demo.hyva.io/default/aim-analog-watch.html
                          - strong [ref=e133]: Aim Analog Watch
                      - paragraph [ref=e134]:
                        - generic [ref=e135]:
                          - generic [ref=e136]: Price
                          - generic [ref=e138]:
                            - generic [ref=e139]: €45.00
                            - text: Excl. Tax
                        - generic [ref=e140]:
                          - generic [ref=e141]: Subtotal
                          - generic [ref=e143]:
                            - generic [ref=e144]: €45.00
                            - text: Excl. Tax
                    - generic [ref=e145]:
                      - generic [ref=e146]:
                        - generic [ref=e147]: Qty
                        - spinbutton "Qty" [ref=e148]: "1"
                      - generic [ref=e149]:
                        - link "Edit Aim Analog Watch" [ref=e150] [cursor=pointer]:
                          - /url: https://demo.hyva.io/default/checkout/cart/configure/id/272776/product_id/36/
                          - img [ref=e151]
                        - button "Remove Aim Analog Watch" [ref=e153] [cursor=pointer]:
                          - img [ref=e154]
          - button "Update Shopping Cart" [ref=e157] [cursor=pointer]
  - contentinfo [ref=e158]:
    - generic [ref=e160]:
      - generic [ref=e162]:
        - generic [ref=e164]:
          - navigation "Company Menu" [ref=e165]:
            - heading "Company" [level=2] [ref=e166]
            - list [ref=e167]:
              - listitem [ref=e168]:
                - link "About" [ref=e169] [cursor=pointer]:
                  - /url: "#"
              - listitem [ref=e170]:
                - link "My Account" [ref=e171] [cursor=pointer]:
                  - /url: https://demo.hyva.io/default/customer/account/
              - listitem [ref=e172]:
                - link "Orders and Returns" [ref=e173] [cursor=pointer]:
                  - /url: https://demo.hyva.io/default/sales/guest/form/
              - listitem [ref=e174]:
                - link "Contact" [ref=e175] [cursor=pointer]:
                  - /url: https://demo.hyva.io/default/contact/
          - navigation "Legal Menu" [ref=e176]:
            - heading "Legal" [level=2] [ref=e177]
            - list [ref=e178]:
              - listitem [ref=e179]:
                - link "Privacy" [ref=e180] [cursor=pointer]:
                  - /url: "#"
              - listitem [ref=e181]:
                - link "Terms and Conditions" [ref=e182] [cursor=pointer]:
                  - /url: "#"
        - generic [ref=e184]:
          - generic [ref=e185]: Select Store
          - button "Main Website Store" [expanded] [ref=e188] [cursor=pointer]
        - form "Subscribe to Newsletter" [ref=e190]:
          - heading "Newsletter" [level=2] [ref=e191]
          - generic [ref=e192]:
            - generic [ref=e193] [cursor=pointer]: Email Address
            - textbox "Email Address" [ref=e194]:
              - /placeholder: Enter your email address
            - button "Subscribe" [ref=e195] [cursor=pointer]
        - generic [ref=e197]:
          - heading "Currency" [level=2] [ref=e198]
          - button "EUR - Euro" [ref=e201] [cursor=pointer]
      - generic [ref=e203]:
        - link "Hyvä Theme" [ref=e204] [cursor=pointer]:
          - /url: https://hyva.io
        - paragraph [ref=e205]:
          - generic [ref=e206]:
            - text: © 2020 Hyva Themes B.V. —
            - link "Go to the Hyva LinkedIn profile" [ref=e207] [cursor=pointer]:
              - /url: https://www.linkedin.com/company/hyv%C3%A4-themes/
              - text: "@hyva_io"
```

# Test source

```ts
  1  | const { test, expect } = require('@playwright/test');
  2  | 
  3  | async function randomUser() {
  4  |   const response = await fetch('https://randomuser.me/api/?nat=US,BR&inc=name,email,login,location,phone');
  5  |   const data = await response.json();
  6  |   const user = data.results[0];
  7  |   return {
  8  |     firstName: user.name.first,
  9  |     lastName: user.name.last,
  10 |     email: user.email,
  11 |     password: user.login.password,
  12 |     city: user.location.city,
  13 |     postcode: user.location.postcode,
  14 |     street: `${user.location.street.number} ${user.location.street.name}`,
  15 |     phone: user.phone,
  16 |     state: user.location.state || 'California',
  17 |     country: 'United States',
  18 |   };
  19 | }
  20 | 
  21 | test.describe('demo.hyva.io workflow', () => {
  22 |   test('homepage loads correctly', async ({ page }) => {
  23 |     await page.goto('/');
  24 |     await expect(page).toHaveURL(/demo.hyva.io/);
  25 |     await expect(page.locator('header')).toBeVisible();
  26 |     await expect(page.locator('text=Hyvä')).toBeVisible({ timeout: 20000 });
  27 |     await expect(page.locator('main')).toBeVisible();
  28 |   });
  29 | 
  30 |   test('search shirt and click last suggestion', async ({ page }) => {
  31 |     await page.goto('/');
  32 |     const searchInput = page.locator('input[type="search"], input[placeholder*="Search"], input[name*="search"]');
  33 |     await expect(searchInput).toBeVisible();
  34 |     await searchInput.fill('shirt');
  35 | 
  36 |     const suggestions = page.locator('ul[role="listbox"] li, [role="option"], .autocomplete-results li, .search-autocomplete li');
  37 |     await expect(suggestions.first()).toBeVisible({ timeout: 10000 });
  38 |     const count = await suggestions.count();
  39 |     if (count > 0) {
  40 |       await suggestions.nth(count - 1).click();
  41 |     } else {
  42 |       await Promise.all([
  43 |         page.waitForResponse(resp => resp.url().includes('/search') && resp.status() === 200),
  44 |         page.keyboard.press('Enter'),
  45 |       ]);
  46 |     }
  47 | 
  48 |     await expect(page).toHaveURL(/search|shirt/i, { timeout: 20000 });
  49 |     await expect(page.locator('text=shirt', { exact: false })).toBeVisible();
  50 |   });
  51 | 
  52 |   test('add product to cart and checkout as guest', async ({ page }) => {
  53 |     await page.goto('/');
  54 |     const productCards = page.locator('.product-item, .product-card, [data-testid="product-card"], .grid .product-item');
  55 |     await expect(productCards.first()).toBeVisible({ timeout: 15000 });
  56 |     const firstProduct = productCards.first();
  57 |     await firstProduct.click();
  58 | 
  59 |     const addToCart = page.locator('button:has-text("Add to Cart"), button:has-text("Add to bag"), button[title*="Add to Cart"]');
  60 |     await expect(addToCart).toBeVisible({ timeout: 15000 });
  61 |     await addToCart.click();
  62 | 
  63 |     await page.locator('[aria-label="Cart"], a[href*="cart"], a:has-text("Cart")').first().click();
> 64 |     await expect(page.locator('text=Shopping Cart, Cart, Your bag')).toBeVisible({ timeout: 15000 });
     |                                                                      ^ Error: expect(locator).toBeVisible() failed
  65 | 
  66 |     await page.locator('a:has-text("Proceed to checkout"), button:has-text("Proceed to checkout"), button:has-text("Checkout")').first().click();
  67 |     await expect(page).toHaveURL(/checkout|onepage/);
  68 | 
  69 |     const user = await randomUser();
  70 |     await page.fill('input[name="firstname"], input[name*="first"], input[id*="firstname"]', user.firstName);
  71 |     await page.fill('input[name="lastname"], input[name*="last"], input[id*="lastname"]', user.lastName);
  72 |     await page.fill('input[name="email"], input[type="email"], input[id*="email"]', user.email);
  73 |     await page.fill('input[name="street[0]"], input[name*="street"], input[id*="street"]', user.street);
  74 |     await page.fill('input[name="city"], input[id*="city"]', user.city);
  75 |     await page.fill('input[name="postcode"], input[id*="postcode"]', String(user.postcode));
  76 |     await page.fill('input[name="telephone"], input[id*="telephone"], input[name*="phone"]', user.phone);
  77 | 
  78 |     const placeOrder = page.locator('button:has-text("Place Order"), button:has-text("Place order"), button:has-text("Place Order")');
  79 |     if (await placeOrder.count()) {
  80 |       await placeOrder.first().scrollIntoViewIfNeeded();
  81 |       await page.waitForTimeout(1000);
  82 |       await expect(placeOrder.first()).toBeVisible();
  83 |     }
  84 |   });
  85 | });
  86 | 
```