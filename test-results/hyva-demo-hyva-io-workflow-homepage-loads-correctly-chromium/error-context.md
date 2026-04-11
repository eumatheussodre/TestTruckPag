# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: hyva.spec.js >> demo.hyva.io workflow >> homepage loads correctly
- Location: tests\hyva.spec.js:22:3

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('text=Hyvä')
Expected: visible
Error: strict mode violation: locator('text=Hyvä') resolved to 7 elements:
    1) <h1 class="mt-0 xl:text-6xl">Hyvä Theme</h1> aka getByRole('heading', { name: 'Hyvä Theme', exact: true })
    2) <h2 class="mt-0 mb-4 text-primary-darker">This is the default Hyvä Theme.</h2> aka getByRole('heading', { name: 'This is the default Hyvä' })
    3) <p>…</p> aka getByText('We\'ve rebuilt the standard')
    4) <strong>Hyvä Commerce</strong> aka getByText('Hyvä Commerce')
    5) <p>↵            This demo store showcases Hyvä Theme…</p> aka getByText('This demo store showcases Hyv')
    6) <a class="btn btn-primary" href="https://hyva.io/hyva-theme-license.html">Start building better with Hyvä.</a> aka getByRole('link', { name: 'Start building better with Hyvä' })
    7) <a href="https://hyva.io" class="text-xl font-medium">Hyvä Theme</a> aka getByRole('link', { name: 'Hyvä Theme' })

Call log:
  - Expect "toBeVisible" with timeout 20000ms
  - waiting for locator('text=Hyvä')

```

# Page snapshot

```yaml
- generic [ref=e2]:
  - banner [ref=e3]:
    - link "Skip to Content" [ref=e4] [cursor=pointer]:
      - /url: "#contentarea"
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
        - button "Toggle minicart, Cart is empty" [ref=e58] [cursor=pointer]:
          - img [ref=e59]
  - main [ref=e63]:
    - generic:
      - alert
    - generic [ref=e65]:
      - region "Hyvä Theme Where good stores begin." [ref=e66]:
        - generic [ref=e67]:
          - generic [ref=e68]:
            - heading "Hyvä Theme" [level=1] [ref=e69]
            - paragraph [ref=e70]: Where good stores begin.
          - paragraph [ref=e71]:
            - link "Visit hyva.io" [ref=e72] [cursor=pointer]:
              - /url: https://hyva.io/
              - text: Visit hyva.io
              - img [ref=e73]
            - button "Preview with a diffrent Colour" [ref=e75] [cursor=pointer]:
              - img "Preview with a diffrent Colour" [ref=e76]
        - generic [ref=e82]:
          - heading "This is the default Hyvä Theme." [level=2] [ref=e83]
          - paragraph [ref=e84]:
            - text: We've rebuilt the standard Magento 2 frontend for speed, simplicity, and joy. Now
            - strong [ref=e85]: open source and free
            - text: ", Hyvä Theme combines the best of Magento frontend development with modern tools developers love, like AlpineJS and Tailwind CSS."
          - paragraph [ref=e86]:
            - text: It's highly-performant out of the box, reduces build times, and powers the next generation of Magento and Adobe Commerce stores built with
            - strong [ref=e87]: Hyvä Commerce
            - text: .
          - paragraph [ref=e88]: This demo store showcases Hyvä Theme (1.4.5) and Hyvä Checkout (1.3.9).
          - paragraph [ref=e89]:
            - link "Start building better with Hyvä." [ref=e90] [cursor=pointer]:
              - /url: https://hyva.io/hyva-theme-license.html
      - region "Watches" [ref=e91]:
        - link "Press to skip carousel" [ref=e92] [cursor=pointer]:
          - /url: "#slider-1-slider-end"
        - heading "Watches" [level=3] [ref=e94]
        - generic [ref=e96]:
          - tabpanel [ref=e97]:
            - generic [ref=e98]:
              - link "Aim Analog Watch" [ref=e99] [cursor=pointer]:
                - /url: https://demo.hyva.io/default/aim-analog-watch.html
                - img "Aim Analog Watch" [ref=e100]
              - generic [ref=e101]:
                - link "Aim Analog Watch" [ref=e103] [cursor=pointer]:
                  - /url: https://demo.hyva.io/default/aim-analog-watch.html
                - img "Aim Analog Watch rating. 4 out of 5 stars" [ref=e105]:
                  - img [ref=e106]
                  - img [ref=e108]
                  - img [ref=e110]
                  - img [ref=e112]
                  - img [ref=e114]
                - generic [ref=e119]: €45.00
                - generic [ref=e120]:
                  - button "Add to Cart Aim Analog Watch" [ref=e121] [cursor=pointer]:
                    - img [ref=e122]
                    - generic [ref=e126]: Add to Cart
                  - generic [ref=e127]:
                    - button "Add to Wish List Aim Analog Watch" [ref=e128] [cursor=pointer]:
                      - img [ref=e129]
                    - button "Add to Compare Aim Analog Watch" [ref=e131] [cursor=pointer]:
                      - img [ref=e132]
          - tabpanel [ref=e135]:
            - generic [ref=e136]:
              - link "Endurance Watch" [ref=e137] [cursor=pointer]:
                - /url: https://demo.hyva.io/default/endurance-watch.html
                - img "Endurance Watch" [ref=e138]
              - generic [ref=e139]:
                - link "Endurance Watch" [ref=e141] [cursor=pointer]:
                  - /url: https://demo.hyva.io/default/endurance-watch.html
                - img "Endurance Watch rating. 4.35 out of 5 stars" [ref=e143]:
                  - img [ref=e144]
                  - img [ref=e146]
                  - img [ref=e148]
                  - img [ref=e150]
                  - img [ref=e153]
                - generic [ref=e158]: €49.00
                - generic [ref=e159]:
                  - button "Add to Cart Endurance Watch" [ref=e160] [cursor=pointer]:
                    - img [ref=e161]
                    - generic [ref=e165]: Add to Cart
                  - generic [ref=e166]:
                    - button "Add to Wish List Endurance Watch" [ref=e167] [cursor=pointer]:
                      - img [ref=e168]
                    - button "Add to Compare Endurance Watch" [ref=e170] [cursor=pointer]:
                      - img [ref=e171]
          - tabpanel [ref=e174]:
            - generic [ref=e175]:
              - link "Summit Watch" [ref=e176] [cursor=pointer]:
                - /url: https://demo.hyva.io/default/summit-watch.html
                - img "Summit Watch" [ref=e177]
              - generic [ref=e178]:
                - link "Summit Watch" [ref=e180] [cursor=pointer]:
                  - /url: https://demo.hyva.io/default/summit-watch.html
                - img "Summit Watch rating. 2.35 out of 5 stars" [ref=e182]:
                  - img [ref=e183]
                  - img [ref=e185]
                  - img [ref=e188]
                  - img [ref=e190]
                  - img [ref=e192]
                - generic [ref=e197]: €54.00
                - generic [ref=e198]:
                  - button "Add to Cart Summit Watch" [ref=e199] [cursor=pointer]:
                    - img [ref=e200]
                    - generic [ref=e204]: Add to Cart
                  - generic [ref=e205]:
                    - button "Add to Wish List Summit Watch" [ref=e206] [cursor=pointer]:
                      - img [ref=e207]
                    - button "Add to Compare Summit Watch" [ref=e209] [cursor=pointer]:
                      - img [ref=e210]
          - tabpanel [ref=e213]:
            - generic [ref=e214]:
              - link "Cruise Dual Analog Watch" [ref=e215] [cursor=pointer]:
                - /url: https://demo.hyva.io/default/cruise-dual-analog-watch.html
                - img "Cruise Dual Analog Watch" [ref=e216]
              - generic [ref=e217]:
                - link "Cruise Dual Analog Watch" [ref=e219] [cursor=pointer]:
                  - /url: https://demo.hyva.io/default/cruise-dual-analog-watch.html
                - img "Cruise Dual Analog Watch rating. 3.25 out of 5 stars" [ref=e221]:
                  - img [ref=e222]
                  - img [ref=e224]
                  - img [ref=e226]
                  - img [ref=e229]
                  - img [ref=e231]
                - generic [ref=e236]: €55.00
                - generic [ref=e237]:
                  - button "Add to Cart Cruise Dual Analog Watch" [ref=e238] [cursor=pointer]:
                    - img [ref=e239]
                    - generic [ref=e243]: Add to Cart
                  - generic [ref=e244]:
                    - button "Add to Wish List Cruise Dual Analog Watch" [ref=e245] [cursor=pointer]:
                      - img [ref=e246]
                    - button "Add to Compare Cruise Dual Analog Watch" [ref=e248] [cursor=pointer]:
                      - img [ref=e249]
          - tabpanel [ref=e252]:
            - generic [ref=e253]:
              - link "Dash Digital Watch" [ref=e254] [cursor=pointer]:
                - /url: https://demo.hyva.io/default/dash-digital-watch.html
                - img "Dash Digital Watch" [ref=e255]
              - generic [ref=e256]:
                - link "Dash Digital Watch" [ref=e258] [cursor=pointer]:
                  - /url: https://demo.hyva.io/default/dash-digital-watch.html
                - img "Dash Digital Watch rating. 3.65 out of 5 stars" [ref=e260]:
                  - img [ref=e261]
                  - img [ref=e263]
                  - img [ref=e265]
                  - img [ref=e268]
                  - img [ref=e270]
                - generic [ref=e275]: €92.00
                - generic [ref=e276]:
                  - button "Add to Cart Dash Digital Watch" [ref=e277] [cursor=pointer]:
                    - img [ref=e278]
                    - generic [ref=e282]: Add to Cart
                  - generic [ref=e283]:
                    - button "Add to Wish List Dash Digital Watch" [ref=e284] [cursor=pointer]:
                      - img [ref=e285]
                    - button "Add to Compare Dash Digital Watch" [ref=e287] [cursor=pointer]:
                      - img [ref=e288]
          - tabpanel [ref=e291]:
            - generic [ref=e292]:
              - link "Luma Analog Watch" [ref=e293] [cursor=pointer]:
                - /url: https://demo.hyva.io/default/luma-analog-watch.html
                - img "Luma Analog Watch" [ref=e294]
              - generic [ref=e295]:
                - link "Luma Analog Watch" [ref=e297] [cursor=pointer]:
                  - /url: https://demo.hyva.io/default/luma-analog-watch.html
                - img "Luma Analog Watch rating. 4 out of 5 stars" [ref=e299]:
                  - img [ref=e300]
                  - img [ref=e302]
                  - img [ref=e304]
                  - img [ref=e306]
                  - img [ref=e308]
                - generic [ref=e313]: €43.00
                - generic [ref=e314]:
                  - button "Add to Cart Luma Analog Watch" [ref=e315] [cursor=pointer]:
                    - img [ref=e316]
                    - generic [ref=e320]: Add to Cart
                  - generic [ref=e321]:
                    - button "Add to Wish List Luma Analog Watch" [ref=e322] [cursor=pointer]:
                      - img [ref=e323]
                    - button "Add to Compare Luma Analog Watch" [ref=e325] [cursor=pointer]:
                      - img [ref=e326]
          - tabpanel [ref=e329]:
            - generic [ref=e330]:
              - link "Bolo Sport Watch" [ref=e331] [cursor=pointer]:
                - /url: https://demo.hyva.io/default/bolo-sport-watch.html
                - img "Bolo Sport Watch" [ref=e332]
              - generic [ref=e333]:
                - link "Bolo Sport Watch" [ref=e335] [cursor=pointer]:
                  - /url: https://demo.hyva.io/default/bolo-sport-watch.html
                - img "Bolo Sport Watch rating. 3.35 out of 5 stars" [ref=e337]:
                  - img [ref=e338]
                  - img [ref=e340]
                  - img [ref=e342]
                  - img [ref=e345]
                  - img [ref=e347]
                - generic [ref=e352]: €49.00
                - generic [ref=e353]:
                  - button "Add to Cart Bolo Sport Watch" [ref=e354] [cursor=pointer]:
                    - img [ref=e355]
                    - generic [ref=e359]: Add to Cart
                  - generic [ref=e360]:
                    - button "Add to Wish List Bolo Sport Watch" [ref=e361] [cursor=pointer]:
                      - img [ref=e362]
                    - button "Add to Compare Bolo Sport Watch" [ref=e364] [cursor=pointer]:
                      - img [ref=e365]
          - tabpanel [ref=e368]:
            - generic [ref=e369]:
              - link "Clamber Watch" [ref=e370] [cursor=pointer]:
                - /url: https://demo.hyva.io/default/clamber-watch.html
                - img "Clamber Watch" [ref=e371]
              - generic [ref=e372]:
                - link "Clamber Watch" [ref=e374] [cursor=pointer]:
                  - /url: https://demo.hyva.io/default/clamber-watch.html
                - img "Clamber Watch rating. 2.65 out of 5 stars" [ref=e376]:
                  - img [ref=e377]
                  - img [ref=e379]
                  - img [ref=e382]
                  - img [ref=e384]
                  - img [ref=e386]
                - generic [ref=e391]: €54.00
                - generic [ref=e392]:
                  - button "Add to Cart Clamber Watch" [ref=e393] [cursor=pointer]:
                    - img [ref=e394]
                    - generic [ref=e398]: Add to Cart
                  - generic [ref=e399]:
                    - button "Add to Wish List Clamber Watch" [ref=e400] [cursor=pointer]:
                      - img [ref=e401]
                    - button "Add to Compare Clamber Watch" [ref=e403] [cursor=pointer]:
                      - img [ref=e404]
      - region "Popular Products" [ref=e408]:
        - link "Press to skip carousel" [ref=e409] [cursor=pointer]:
          - /url: "#slider-2-slider-end"
        - heading "Popular Products" [level=3] [ref=e411]
        - generic [ref=e413]:
          - tabpanel [ref=e414]:
            - generic [ref=e415]:
              - link "Lando Gym Jacket" [ref=e416] [cursor=pointer]:
                - /url: https://demo.hyva.io/default/lando-gym-jacket.html
                - img "Lando Gym Jacket" [ref=e417]
              - generic [ref=e418]:
                - link "Lando Gym Jacket" [ref=e420] [cursor=pointer]:
                  - /url: https://demo.hyva.io/default/lando-gym-jacket.html
                - img "Lando Gym Jacket rating. 3.35 out of 5 stars" [ref=e422]:
                  - img [ref=e423]
                  - img [ref=e425]
                  - img [ref=e427]
                  - img [ref=e430]
                  - img [ref=e432]
                - generic [ref=e435]:
                  - radiogroup "Size" [ref=e438]
                  - radiogroup "Color" [ref=e441]
                - generic [ref=e446]: €99.00
                - generic [ref=e447]:
                  - button "Add to Cart Lando Gym Jacket" [ref=e448] [cursor=pointer]:
                    - img [ref=e449]
                    - generic [ref=e453]: Add to Cart
                  - generic [ref=e454]:
                    - button "Add to Wish List Lando Gym Jacket" [ref=e455] [cursor=pointer]:
                      - img [ref=e456]
                    - button "Add to Compare Lando Gym Jacket" [ref=e458] [cursor=pointer]:
                      - img [ref=e459]
          - tabpanel [ref=e462]:
            - generic [ref=e463]:
              - link "Didi Sport Watch" [ref=e464] [cursor=pointer]:
                - /url: https://demo.hyva.io/default/didi-sport-watch.html
                - img "Didi Sport Watch" [ref=e465]
              - generic [ref=e466]:
                - link "Didi Sport Watch" [ref=e468] [cursor=pointer]:
                  - /url: https://demo.hyva.io/default/didi-sport-watch.html
                - img "Didi Sport Watch rating. 3.5 out of 5 stars" [ref=e470]:
                  - img [ref=e471]
                  - img [ref=e473]
                  - img [ref=e475]
                  - img [ref=e478]
                  - img [ref=e480]
                - generic [ref=e485]: €92.00
                - generic [ref=e486]:
                  - button "Add to Cart Didi Sport Watch" [ref=e487] [cursor=pointer]:
                    - img [ref=e488]
                    - generic [ref=e492]: Add to Cart
                  - generic [ref=e493]:
                    - button "Add to Wish List Didi Sport Watch" [ref=e494] [cursor=pointer]:
                      - img [ref=e495]
                    - button "Add to Compare Didi Sport Watch" [ref=e497] [cursor=pointer]:
                      - img [ref=e498]
          - tabpanel [ref=e501]:
            - generic [ref=e502]:
              - link "Dash Digital Watch" [ref=e503] [cursor=pointer]:
                - /url: https://demo.hyva.io/default/dash-digital-watch.html
                - img "Dash Digital Watch" [ref=e504]
              - generic [ref=e505]:
                - link "Dash Digital Watch" [ref=e507] [cursor=pointer]:
                  - /url: https://demo.hyva.io/default/dash-digital-watch.html
                - img "Dash Digital Watch rating. 3.65 out of 5 stars" [ref=e509]:
                  - img [ref=e510]
                  - img [ref=e512]
                  - img [ref=e514]
                  - img [ref=e517]
                  - img [ref=e519]
                - generic [ref=e524]: €92.00
                - generic [ref=e525]:
                  - button "Add to Cart Dash Digital Watch" [ref=e526] [cursor=pointer]:
                    - img [ref=e527]
                    - generic [ref=e531]: Add to Cart
                  - generic [ref=e532]:
                    - button "Add to Wish List Dash Digital Watch" [ref=e533] [cursor=pointer]:
                      - img [ref=e534]
                    - button "Add to Compare Dash Digital Watch" [ref=e536] [cursor=pointer]:
                      - img [ref=e537]
          - tabpanel [ref=e540]:
            - generic [ref=e541]:
              - link "Ingrid Running Jacket" [ref=e542] [cursor=pointer]:
                - /url: https://demo.hyva.io/default/ingrid-running-jacket.html
                - img "Ingrid Running Jacket" [ref=e543]
              - generic [ref=e544]:
                - link "Ingrid Running Jacket" [ref=e546] [cursor=pointer]:
                  - /url: https://demo.hyva.io/default/ingrid-running-jacket.html
                - img "Ingrid Running Jacket rating. 4.5 out of 5 stars" [ref=e548]:
                  - img [ref=e549]
                  - img [ref=e551]
                  - img [ref=e553]
                  - img [ref=e555]
                  - img [ref=e558]
                - generic [ref=e561]:
                  - radiogroup "Size" [ref=e564]
                  - radiogroup "Color" [ref=e567]
                - generic [ref=e572]: €84.00
                - generic [ref=e573]:
                  - button "Add to Cart Ingrid Running Jacket" [ref=e574] [cursor=pointer]:
                    - img [ref=e575]
                    - generic [ref=e579]: Add to Cart
                  - generic [ref=e580]:
                    - button "Add to Wish List Ingrid Running Jacket" [ref=e581] [cursor=pointer]:
                      - img [ref=e582]
                    - button "Add to Compare Ingrid Running Jacket" [ref=e584] [cursor=pointer]:
                      - img [ref=e585]
          - tabpanel [ref=e588]:
            - generic [ref=e589]:
              - link "Juno Jacket" [ref=e590] [cursor=pointer]:
                - /url: https://demo.hyva.io/default/juno-jacket.html
                - img "Juno Jacket" [ref=e591]
              - generic [ref=e592]:
                - link "Juno Jacket" [ref=e594] [cursor=pointer]:
                  - /url: https://demo.hyva.io/default/juno-jacket.html
                - img "Juno Jacket rating. 4.35 out of 5 stars" [ref=e596]:
                  - img [ref=e597]
                  - img [ref=e599]
                  - img [ref=e601]
                  - img [ref=e603]
                  - img [ref=e606]
                - generic [ref=e609]:
                  - radiogroup "Size" [ref=e612]
                  - radiogroup "Color" [ref=e615]
                - generic [ref=e620]: €77.00
                - generic [ref=e621]:
                  - button "Add to Cart Juno Jacket" [ref=e622] [cursor=pointer]:
                    - img [ref=e623]
                    - generic [ref=e627]: Add to Cart
                  - generic [ref=e628]:
                    - button "Add to Wish List Juno Jacket" [ref=e629] [cursor=pointer]:
                      - img [ref=e630]
                    - button "Add to Compare Juno Jacket" [ref=e632] [cursor=pointer]:
                      - img [ref=e633]
          - tabpanel [ref=e636]:
            - generic [ref=e637]:
              - link "Olivia 1/4 Zip Light Jacket" [ref=e638] [cursor=pointer]:
                - /url: https://demo.hyva.io/default/olivia-1-4-zip-light-jacket.html
                - img "Olivia 1/4 Zip Light Jacket" [ref=e639]
              - generic [ref=e640]:
                - link "Olivia 1/4 Zip Light Jacket" [ref=e642] [cursor=pointer]:
                  - /url: https://demo.hyva.io/default/olivia-1-4-zip-light-jacket.html
                - img "Olivia 1/4 Zip Light Jacket rating. 0 out of 5 stars" [ref=e644]:
                  - img [ref=e645]
                  - img [ref=e647]
                  - img [ref=e649]
                  - img [ref=e651]
                  - img [ref=e653]
                - generic [ref=e656]:
                  - radiogroup "Size" [ref=e659]
                  - radiogroup "Color" [ref=e662]
                - generic [ref=e667]: €77.00
                - generic [ref=e668]:
                  - button "Add to Cart Olivia 1/4 Zip Light Jacket" [ref=e669] [cursor=pointer]:
                    - img [ref=e670]
                    - generic [ref=e674]: Add to Cart
                  - generic [ref=e675]:
                    - button "Add to Wish List Olivia 1/4 Zip Light Jacket" [ref=e676] [cursor=pointer]:
                      - img [ref=e677]
                    - button "Add to Compare Olivia 1/4 Zip Light Jacket" [ref=e679] [cursor=pointer]:
                      - img [ref=e680]
          - tabpanel [ref=e683]:
            - generic [ref=e684]:
              - link "Stellar Solar Jacket" [ref=e685] [cursor=pointer]:
                - /url: https://demo.hyva.io/default/stellar-solar-jacket.html
                - img "Stellar Solar Jacket" [ref=e686]
              - generic [ref=e687]:
                - link "Stellar Solar Jacket" [ref=e689] [cursor=pointer]:
                  - /url: https://demo.hyva.io/default/stellar-solar-jacket.html
                - img "Stellar Solar Jacket rating. 3.35 out of 5 stars" [ref=e691]:
                  - img [ref=e692]
                  - img [ref=e694]
                  - img [ref=e696]
                  - img [ref=e699]
                  - img [ref=e701]
                - generic [ref=e704]:
                  - radiogroup "Size" [ref=e707]
                  - radiogroup "Color" [ref=e710]
                - generic [ref=e715]: €75.00
                - generic [ref=e716]:
                  - button "Add to Cart Stellar Solar Jacket" [ref=e717] [cursor=pointer]:
                    - img [ref=e718]
                    - generic [ref=e722]: Add to Cart
                  - generic [ref=e723]:
                    - button "Add to Wish List Stellar Solar Jacket" [ref=e724] [cursor=pointer]:
                      - img [ref=e725]
                    - button "Add to Compare Stellar Solar Jacket" [ref=e727] [cursor=pointer]:
                      - img [ref=e728]
          - tabpanel [ref=e731]:
            - generic [ref=e732]:
              - link "Impulse Duffle" [ref=e733] [cursor=pointer]:
                - /url: https://demo.hyva.io/default/impulse-duffle.html
                - img "Impulse Duffle" [ref=e734]
              - generic [ref=e735]:
                - link "Impulse Duffle" [ref=e737] [cursor=pointer]:
                  - /url: https://demo.hyva.io/default/impulse-duffle.html
                - img "Impulse Duffle rating. 4 out of 5 stars" [ref=e739]:
                  - img [ref=e740]
                  - img [ref=e742]
                  - img [ref=e744]
                  - img [ref=e746]
                  - img [ref=e748]
                - generic [ref=e753]: €74.00
                - generic [ref=e754]:
                  - button "Add to Cart Impulse Duffle" [ref=e755] [cursor=pointer]:
                    - img [ref=e756]
                    - generic [ref=e760]: Add to Cart
                  - generic [ref=e761]:
                    - button "Add to Wish List Impulse Duffle" [ref=e762] [cursor=pointer]:
                      - img [ref=e763]
                    - button "Add to Compare Impulse Duffle" [ref=e765] [cursor=pointer]:
                      - img [ref=e766]
  - contentinfo [ref=e770]:
    - generic [ref=e772]:
      - generic [ref=e774]:
        - generic [ref=e776]:
          - navigation "Company Menu" [ref=e777]:
            - heading "Company" [level=2] [ref=e778]
            - list [ref=e779]:
              - listitem [ref=e780]:
                - link "About" [ref=e781] [cursor=pointer]:
                  - /url: "#"
              - listitem [ref=e782]:
                - link "My Account" [ref=e783] [cursor=pointer]:
                  - /url: https://demo.hyva.io/default/customer/account/
              - listitem [ref=e784]:
                - link "Orders and Returns" [ref=e785] [cursor=pointer]:
                  - /url: https://demo.hyva.io/default/sales/guest/form/
              - listitem [ref=e786]:
                - link "Contact" [ref=e787] [cursor=pointer]:
                  - /url: https://demo.hyva.io/default/contact/
          - navigation "Legal Menu" [ref=e788]:
            - heading "Legal" [level=2] [ref=e789]
            - list [ref=e790]:
              - listitem [ref=e791]:
                - link "Privacy" [ref=e792] [cursor=pointer]:
                  - /url: "#"
              - listitem [ref=e793]:
                - link "Terms and Conditions" [ref=e794] [cursor=pointer]:
                  - /url: "#"
        - generic [ref=e796]:
          - generic [ref=e797]: Select Store
          - button "Main Website Store" [expanded] [ref=e800] [cursor=pointer]
        - form "Subscribe to Newsletter" [ref=e802]:
          - heading "Newsletter" [level=2] [ref=e803]
          - generic [ref=e804]:
            - generic [ref=e805] [cursor=pointer]: Email Address
            - textbox "Email Address" [ref=e806]:
              - /placeholder: Enter your email address
            - button "Subscribe" [ref=e807] [cursor=pointer]
        - generic [ref=e809]:
          - heading "Currency" [level=2] [ref=e810]
          - button "EUR - Euro" [ref=e813] [cursor=pointer]
      - generic [ref=e815]:
        - link "Hyvä Theme" [ref=e816] [cursor=pointer]:
          - /url: https://hyva.io
        - paragraph [ref=e817]:
          - generic [ref=e818]:
            - text: © 2020 Hyva Themes B.V. —
            - link "Go to the Hyva LinkedIn profile" [ref=e819] [cursor=pointer]:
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
> 26 |     await expect(page.locator('text=Hyvä')).toBeVisible({ timeout: 20000 });
     |                                             ^ Error: expect(locator).toBeVisible() failed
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
  64 |     await expect(page.locator('text=Shopping Cart, Cart, Your bag')).toBeVisible({ timeout: 15000 });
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