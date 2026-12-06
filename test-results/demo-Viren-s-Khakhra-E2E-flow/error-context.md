# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: demo.spec.js >> Viren's Khakhra E2E flow
- Location: tests\demo.spec.js:3:1

# Error details

```
Test timeout of 30000ms exceeded.
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e4]:
    - banner [ref=e5]:
      - paragraph [ref=e6]: Aaj Kya Pack Hua
      - heading "Packing & Stock" [level=1] [ref=e7]
    - main [ref=e8]:
      - generic [ref=e9]:
        - generic [ref=e10]:
          - generic [ref=e11]: Fast Floor Packing
          - button "Adjust Stock" [ref=e12] [cursor=pointer]
        - textbox [ref=e14]: 2026-12-06
        - combobox [ref=e15]:
          - option "Plain Khakhra" [selected]
          - option "Masala Khakhra"
          - option "Jira Khakhra"
          - option "Methi Khakhra"
          - option "Pavbhaji Khakhra"
          - option "Panipuri Khakhra"
          - option "Thepla"
          - option "Aymbil Khakhra"
          - option "Roasted Khakhra"
          - option "Jaw Khakhra (Barley)"
          - option "Moong Khakhra"
          - option "Rajgira Khakhra"
          - option "Chorafali Khakhra"
          - option "Besan Khakhra"
          - option "Moth Khakhra"
          - option "Ajwain Khakhra"
          - option "Nachni Khakhra"
          - option "Oats Khakhra"
          - option "Bajri Khakhra (Pearl Millet)"
          - option "Jowar Khakhra (Sorghum)"
          - option "Ragi Khakhra (Finger Millet)"
          - option "Pure Ghee Khakhra"
          - option "Multigrain Khakhra"
          - option "Bajri + Methi Khakhra"
          - option "Peanut Chikki"
          - option "Till (Sesame) Chikki"
        - generic [ref=e16]:
          - button "0.25 kg" [ref=e17] [cursor=pointer]
          - button "0.5 kg" [ref=e18] [cursor=pointer]
          - button "1 kg" [ref=e19] [cursor=pointer]
        - generic [ref=e20]:
          - button "+1 kg" [ref=e21] [cursor=pointer]
          - button "+2 kg" [ref=e22] [cursor=pointer]
          - button "+5 kg" [ref=e23] [cursor=pointer]
          - button "+10 kg" [ref=e24] [cursor=pointer]
      - paragraph [ref=e26]: Live Ready Stock
    - navigation [ref=e27]:
      - link "Home" [ref=e28] [cursor=pointer]:
        - /url: /
      - link "Orders" [ref=e33] [cursor=pointer]:
        - /url: /orders
      - link "Packing" [ref=e38] [cursor=pointer]:
        - /url: /packing
      - link "Deliver" [ref=e44] [cursor=pointer]:
        - /url: /deliveries
      - link "More" [ref=e51] [cursor=pointer]:
        - /url: /more
  - alert [ref=e58]: Packing & Stock | Viren's Khakhra
```