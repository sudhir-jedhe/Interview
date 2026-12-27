# **Semantic HTML Tags – Senior React Developer Interview**

## **1. What are Semantic Tags?**

Semantic HTML tags are HTML elements that clearly describe the **meaning and purpose of their content** to browsers, developers, search engines and assistive technologies.

In simple words, semantic tags tell us what the content represents, not just how it looks.

For example:

- `<header>` – Header section.
- `<nav>` – Navigation links.
- `<main>` – Main page content.
- `<section>` – A thematic section.
- `<article>` – Independent content.
- `<aside>` – Related or supplementary content.
- `<footer>` – Footer section.

## **2. Semantic vs Non-Semantic Tags**

| Semantic tags | Non-semantic tags |
| ------------- | ----------------- |
| `<header>`    | `<div>`           |
| `<nav>`       | `<div>`           |
| `<main>`      | `<div>`           |
| `<article>`   | `<div>`           |
| `<section>`   | `<div>`           |
| `<footer>`    | `<span>`          |

**Example: Non-semantic HTML**

```html
<div class="header">
  <div class="navigation">
    <a href="/home">Home</a>
    <a href="/accounts">Accounts</a>
  </div>
</div>

<div class="main-content">
  <h1>Banking Dashboard</h1>
</div>

<div class="footer">
  Copyright 2026
</div>
```

**Example: Semantic HTML**

```html
<header>
  <nav aria-label="Main navigation">
    <a href="/home">Home</a>
    <a href="/accounts">Accounts</a>
  </nav>
</header>

<main>
  <h1>Banking Dashboard</h1>
</main>

<footer>
  Copyright 2026
</footer>
```

Both can look identical with CSS, but semantic HTML communicates the page structure more clearly.

## **3. Why should we use Semantic Tags?**

There are five important benefits.

### **1. Accessibility**

Screen readers use semantic HTML to help users understand and navigate the page.

For example:

```html
<nav aria-label="Main navigation">
  <a href="/dashboard">Dashboard</a>
  <a href="/transactions">Transactions</a>
</nav>
```

A screen reader can identify this as a navigation landmark.

### **2. SEO (Search Engine Optimization)**

Search engines can better understand the structure and meaning of page content.

For example:

```html
<main>
  <article>
    <h1>Personal Banking Services</h1>
    <p>Explore our banking services.</p>
  </article>
</main>
```

Semantic structure can help search engines interpret content, although using semantic tags alone does not guarantee better rankings.

### **3. Code Readability**

Compare:

```html
<div class="header"></div>
<div class="main"></div>
<div class="footer"></div>
```

With:

```html
<header></header>
<main></main>
<footer></footer>
```

The second example makes the purpose immediately understandable.

### **4. Maintainability**

When multiple developers work on a React application, semantic tags make the HTML structure easier to understand, review and maintain.

### **5. Keyboard and Assistive Technology Navigation**

Semantic landmarks such as `<main>`, `<nav>` and `<footer>` help users navigate a page using assistive technologies.

Native interactive elements such as `<button>` also provide built-in keyboard behavior.

## **4. Important Semantic HTML Tags**

[Header UI designs, themes, templates and downloadable graphic elements on Dribbble](https://images.openai.com/static-rsc-4/Cgv0zdewA81kBvtTwNN_ZWKBN8VCv6uF47EdWhqr6aL_RmTBWzU7qez4DWK6hxmn1yo4VSyjPl4HTMOcyBb3BdvFSye16lyk17G3JkFQKPpPGjbcCmkgNpRFcXiHRrqy-mI-hwaW0xgl90hhPwoHXrcihav7OcvJy0VhmSkfE8U?purpose=inline)

`<header>`

Represents introductory content or a page/section header.

[Common UI Components course lesson | Uxcel](https://images.openai.com/static-rsc-4/tY3izLq9fLJhlwvme_MeBxXDoYGVBL-NVpJFBObTSMxX_lmL44xpNDOjF5gW3Fz5P-PeuVTJu3IWp-6qpuJOIyzgxkDuwv5RetJTdhJvgPwzQ9dv3v31n_M-tJNw_pr0yZCaFyIDi6PcnR8YXlxUrMR-t58jzGTg_DPOz41gC_s?purpose=inline)

`<nav>`

Represents a major navigation section.

[GitHub - ahlam-laouadi/Dashboard_ReactJS: Admin dashboard build with ReactJs and Sass preprocessor with dark and light mode.](https://images.openai.com/static-rsc-4/gCzGjIZtJesZLiaX64zHTYmCzeRynCsWMUX5CCTEE2Vc3XAy6GCyL2VAal0OCoG-DeYlYVDXWThWOBrtZR7kHpQiKTMg-fGrbErWDiA7_94gNaYM5wBr7KUteBQxKgRxXeJFcIRZ8TbujOeJV9epzR0jQtJvIDUUGYqIuK8P3Y8?purpose=inline)

`<main>`

Represents the dominant content of the page.

[Blog Cards by inovalix on Dribbble](https://images.openai.com/static-rsc-4/EaJ98XokfGtf0sZyLmHgxDuL7OXiFBC8bdCZ_GtJyVOzoXewscW3IiLpWPYODLrgrgkmbUH0cFy3FmICvdd8NlqmEGBQBy87Q0n50OW5pQ-Otml1twa5tJrzhG_TRtMPlI1LOox2lIaksbJw4xeIF-WlaoTykQdeZ2d_Aep8P6w?purpose=inline)

`<article>`

Represents self-contained content, such as a blog post or news item.

[Add Related News - Bloomreach Experience Manager (PaaS/Self-Hosted) - The Fast and Flexible Headless CMS](https://images.openai.com/static-rsc-4/bDtIOLWOJ3bbGZIs7xV-Merf2-IG74BPZq6gc0Vk8SYJ1LXMCJkQjk_YaQNWrX-LzeoOuJ1wDOSxoRim5DgmCkkhFL_4unKeXSGz3k01ptDPUSwOxkc44_At-2kcsp_YfRjAFkluNPaTRdkvI2tWUBE6pBXiu0IhNIyNB_a7CIw?purpose=inline)

`<aside>`

Represents complementary content, such as a sidebar.

[Footer - UI Dux](https://images.openai.com/static-rsc-4/hhwZFhOcn0X0iMD6ZmYIQp5FFL-5H7B38DiOQxo5gBdQpb-E9pY3jVOmlgLIYwWdRB8EqLet_1FkSTI0IGENLrc10uWcsK8aEeO7FnrfeUQQ2WsikJQ2vg8UJhxeYC94h0Dzlq4JAwWue5B11th9S_KU7ukCI1qMz7VHXYytbOQ?purpose=inline)

`<footer>`

Represents footer information for a page or section.

Other useful semantic elements:

| Element        | Purpose                              |
| -------------- | ------------------------------------ |
| `<section>`    | Thematic grouping of content         |
| `<figure>`     | Self-contained illustration or media |
| `<figcaption>` | Caption for a figure                 |
| `<time>`       | Date or time                         |
| `<details>`    | Expandable disclosure                |
| `<summary>`    | Visible heading for details          |
| `<mark>`       | Highlighted text                     |
| `<address>`    | Contact information                  |
| `<form>`       | User input form                      |

## **5. Real-world React example**

Suppose you are developing a banking dashboard.

```typescript
function BankingDashboard() {
  return (
    <>
      <header>
        <h1>My Banking Portal</h1>

        <nav aria-label="Main navigation">
          <a href="/dashboard">Dashboard</a>
          <a href="/accounts">Accounts</a>
          <a href="/transactions">Transactions</a>
        </nav>
      </header>

      <main>
        <section aria-labelledby="balance-heading">
          <h2 id="balance-heading">Account Balance</h2>
          <p>₹1,50,000</p>
        </section>

        <section aria-labelledby="transactions-heading">
          <h2 id="transactions-heading">Recent Transactions</h2>

          <article>
            <h3>Salary Credit</h3>
            <p>₹75,000</p>
            <time dateTime="2026-12-26">
              26 December 2026
            </time>
          </article>
        </section>
      </main>

      <footer>
        <p>© Banking Portal</p>
      </footer>
    </>
  );
}
```

Notice that we use HTML semantic elements directly inside React JSX.

## **6. Important interview trick questions**

**Q1. Does using semantic tags automatically improve SEO?**

No. They help search engines understand content structure, but SEO depends on many factors, including content quality, performance and indexing.

**Q2. Can we use multiple&#x20;**`<header>`**&#x20;and&#x20;**`<footer>`**&#x20;elements?**

Yes. They can be used for the page and for individual sections or articles.

**Q3. Can we use multiple&#x20;**`<main>`**&#x20;elements?**

Only one `<main>` should be visible in the document at a time.

**Q4. Is&#x20;**`<div>`**&#x20;a semantic tag?**

No. It is a generic container without inherent semantic meaning.

**Q5. Is&#x20;**`<section>`**&#x20;and&#x20;**`<article>`**&#x20;the same?**

No.

- `<section>` groups related content.
- `<article>` represents independent, self-contained content.

**Q6. Should we use&#x20;**`<div onClick>`**&#x20;instead of&#x20;**`<button>`**?**

Prefer `<button>` for clickable actions because it provides native keyboard accessibility, focus behavior and button semantics.

## **7. Interview-ready answer (30 seconds)**

Semantic HTML tags are HTML elements that describe the meaning and purpose of the content rather than just its appearance.

For example, header, nav, main, section, article and footer.

I use semantic tags in React applications because they improve accessibility, SEO, code readability and maintainability.

They also help screen readers understand the page structure and allow users to navigate content more effectively.

For example, in a banking dashboard, I use header for the application header, nav for navigation menus, main for primary content, section for account information and footer for footer content.

I prefer semantic HTML elements wherever appropriate instead of using div elements for everything.

**Remember for interviews:** Semantic HTML = Meaning + Accessibility + Structure + Maintainability.

Do you know purpose of Aside & Section (Semantic Tags) ?

Yes. Both `<aside>` and `<section>` are semantic HTML5 tags, but they serve different purposes.

## **1. What is&#x20;**`<section>`**?**

The `<section>` tag represents a **thematic grouping of related content** within a webpage.

Use it when you want to divide a page into meaningful sections, usually with a heading.

**Example: Banking Dashboard**

```javascript
function Dashboard() {
  return (
    <main>
      <section aria-labelledby="balance-heading">
        <h2 id="balance-heading">Account Balance</h2>
        <p>₹1,50,000</p>
      </section>

      <section aria-labelledby="transactions-heading">
        <h2 id="transactions-heading">Recent Transactions</h2>
        <p>Salary credited: ₹75,000</p>
      </section>
    </main>
  );
}
```

Here:

- First section represents account balance.
- Second section represents recent transactions.
- Both sections contain related information grouped by purpose.

## **2. What is&#x20;**`<aside>`**?**

The `<aside>` tag represents **additional or supplementary content** that is related to the main content but is not essential to its primary flow.

It is commonly used for:

- Sidebars.
- Related articles.
- Helpful information.
- Advertisements.
- Additional navigation.
- Tips and recommendations.

**Example: Banking Dashboard**

```javascript
function Dashboard() {
  return (
    <main>
      <section>
        <h2>Account Balance</h2>
        <p>₹1,50,000</p>
      </section>

      <aside>
        <h2>Financial Tips</h2>
        <p>Consider maintaining an emergency fund.</p>
      </aside>
    </main>
  );
}
```

Here:

- `<section>` contains the primary account information.
- `<aside>` contains supplementary financial advice.

## **3. Difference between&#x20;**`<aside>`**&#x20;and&#x20;**`<section>`

| `<section>`                        | `<aside>`                                   |
| ---------------------------------- | ------------------------------------------- |
| Groups related content             | Contains supplementary content              |
| Represents a thematic section      | Represents complementary information        |
| Usually has a heading              | Can have a heading                          |
| Part of the main content structure | Related but not central to the main content |
| Example: Transaction History       | Example: Financial Tips                     |

## **4. Visual understanding**

**HEADER**

**NAVIGATION**

**SECTION 1**

Account Balance

**SECTION 2**

Transaction History

**ASIDE**

Financial Tips

**FOOTER**

● Main content

● Supplementary content

## **5. Important interview follow-up questions**

**Q1. Can we use multiple&#x20;**`<section>`**&#x20;tags?**

Yes. A page can contain multiple sections, each grouping related content.

**Q2. Can we use&#x20;**`<aside>`**&#x20;inside&#x20;**`<section>`**?**

Yes. For example, an article section can contain related information in an aside.

**Q3. Is&#x20;**`<aside>`**&#x20;always displayed on the right side?**

No. Its position is controlled by CSS. The semantic meaning does not depend on its visual position.

**Q4. Can we replace&#x20;**`<section>`**&#x20;with&#x20;**`<div>`**?**

Technically yes, but `<div>` has no inherent semantic meaning. Use `<section>` when the content represents a meaningful thematic grouping.

**Q5. Can&#x20;**`<aside>`**&#x20;be outside&#x20;**`<main>`**?**

Yes. For example, a site-wide sidebar or complementary content can be outside `<main>`.

## **6. Interview-ready answer**

The purpose of the section tag is to group related content into meaningful thematic sections. For example, in a banking dashboard, Account Balance and Transaction History can be separate sections.

The aside tag is used for supplementary content that is related to the main content but is not part of its primary flow. For example, Financial Tips, Related Articles or a sidebar.

The main difference is that section represents a thematic grouping of content, whereas aside represents complementary information.

Both tags improve HTML semantics, accessibility and code readability.

**Remember:**

- `<section>` = Group of related content.
- `<aside>` = Additional or complementary content.
