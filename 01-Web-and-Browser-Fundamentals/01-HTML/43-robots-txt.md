## **What is robots.txt?**

**robots.txt** is a text file placed in the root directory of a website. It tells search engine crawlers (Googlebot, Bingbot, etc.) which URLs or sections of the website they are allowed or disallowed to crawl.

It is part of the **Robots Exclusion Protocol (REP)**.

Example:

`https://example.com/robots.txt`

## **1. Basic robots.txt example**

```txt
User-agent: *
Disallow: /admin/
Disallow: /private/
Allow: /public/

Sitemap: https://example.com/sitemap.xml
```

Explanation:

| Directive             | Purpose                                      |
| --------------------- | -------------------------------------------- |
| `User-agent: *`       | Applies to all crawlers                      |
| `Disallow: /admin/`   | Requests crawlers not to crawl admin pages   |
| `Disallow: /private/` | Requests crawlers not to crawl private pages |
| `Allow: /public/`     | Allows crawling of public pages              |
| `Sitemap:`            | Provides the sitemap location                |

## **2. Important robots.txt directives**

**Allow all pages:**

```txt
User-agent: *
Allow: /
```

**Block the entire website:**

```txt
User-agent: *
Disallow: /
```

**Block a particular crawler:**

```txt
User-agent: Googlebot
Disallow: /admin/
```

**Block all crawlers from a specific directory:**

```txt
User-agent: *
Disallow: /dashboard/
```

## **3. robots.txt vs sitemap.xml vs meta robots**

| Feature          | robots.txt        | sitemap.xml            | Meta robots                       |
| ---------------- | ----------------- | ---------------------- | --------------------------------- |
| Purpose          | Controls crawling | Lists important URLs   | Controls indexing/following       |
| Location         | Root directory    | Usually root directory | HTML head                         |
| Scope            | Website paths     | Website URLs           | Individual page                   |
| Blocks indexing? | No, not reliably  | No                     | `noindex` can request no indexing |

Example of a meta robots tag:

```html
<head>
  <meta name="robots" content="noindex, nofollow">
</head>
```

**Important security point:** `robots.txt` is not a security mechanism. It does not prevent users from accessing restricted pages. Always implement authentication and authorization on the backend.

## **4. Real-world React banking application scenario**

Imagine you are developing a banking dashboard.

You may want search engines to crawl:

- Home page
- About us
- Public product information
- Public investment information

You may want to discourage crawling of:

- Customer dashboard
- Login page
- Internal application routes

Example:

```txt
User-agent: *
Allow: /

Disallow: /dashboard/
Disallow: /account/
Disallow: /transactions/
Disallow: /login/

Sitemap: https://bankingexample.com/sitemap.xml
```

However, these routes must still be protected through backend authorization. A robots.txt rule does not protect customer information.

## **5. Senior React Developer interview questions**

1. What is robots.txt and why is it used?
2. Where should robots.txt be placed in a React application?
3. What is the difference between robots.txt and sitemap.xml?
4. Does robots.txt prevent Google from indexing a page?
5. How do you configure robots.txt in a React + Vite application?
6. How do you prevent staging websites from appearing in Google search?
7. Can robots.txt protect confidential banking information?

**Interview-ready answer:**

"robots.txt is a file located in the root directory of a website. It provides crawling instructions to search engine bots. In React applications, I can place it inside the public directory so it is served from the website root. I use it to manage crawler access to public and non-public routes, but I never rely on it for security because authentication and authorization must be handled on the server."

**Remember:** `robots.txt` controls crawling; `noindex` controls indexing; authentication controls access.

# **robots.txt – Senior React Developer Interview Answers**

These questions cover SEO, React application deployment, search engine crawling, and security. Let's use a React + Vite banking application as the practical example.

## **1. What is robots.txt and why is it used?**

<details><summary>Show Answer</summary>


`robots.txt` is a plain-text file located at the root of a website. It provides instructions to search engine crawlers about which URLs or directories they should or should not crawl.

It follows the Robots Exclusion Protocol.

Example:

```txt
User-agent: *
Disallow: /admin/
Disallow: /dashboard/

Sitemap: https://example.com/sitemap.xml
```

**Why do we use it?**

- Control search engine crawling.
- Avoid unnecessary crawling of certain URLs.
- Help search engines discover the sitemap.
- Manage crawler access to different website sections.

**Real-world scenario:** In a banking application, I may allow crawlers to crawl public pages such as Home, About Us, and Products, while requesting them not to crawl internal dashboard routes.

Important: It is a crawler instruction, not an access-control mechanism.


</details>

## **2. Where should robots.txt be placed in a React application?**

<details><summary>Show Answer</summary>


In a React application, `robots.txt` should be placed in the root of the publicly served website.

For a React + Vite project, place it inside the `public` directory.

Project structure:

```plaintext
my-react-app/
│
├── public/
│   ├── robots.txt
│   ├── favicon.ico
│   └── sitemap.xml
│
├── src/
│   ├── components/
│   ├── pages/
│   ├── App.tsx
│   └── main.tsx
│
├── index.html
└── vite.config.ts
```

Vite copies files from `public` to the root of the build output without changing their names.

After deployment:

```plaintext
https://example.com/robots.txt
```

You can verify it by opening that URL in a browser.


</details>

## **3. What is the difference between robots.txt and sitemap.xml?**

<details><summary>Show Answer</summary>


Both files support SEO, but they have different responsibilities.

| robots.txt                          | sitemap.xml                                    |
| ----------------------------------- | ---------------------------------------------- |
| Provides crawling instructions      | Lists URLs you want search engines to discover |
| Can disallow crawling of paths      | Helps search engines discover pages            |
| Located at website root             | Usually located at website root                |
| Uses plain text directives          | Uses XML format                                |
| Does not guarantee indexing control | Does not guarantee indexing                    |

Example robots.txt:

```txt
User-agent: *
Disallow: /admin/

Sitemap: https://example.com/sitemap.xml
```

Example sitemap.xml:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">

  <url>
    <loc>https://example.com/</loc>
  </url>

  <url>
    <loc>https://example.com/about</loc>
  </url>

  <url>
    <loc>https://example.com/products</loc>
  </url>

</urlset>
```

**Interview point:** robots.txt tells crawlers where they should or shouldn't crawl. Sitemap.xml helps crawlers discover important URLs.


</details>

## **4. Does robots.txt prevent Google from indexing a page?**

**Answer: No.**

This is a very important interview question.

`robots.txt` controls crawling, not guaranteed indexing.

For example:

```txt
User-agent: *
Disallow: /dashboard/
```

Google may discover `/dashboard/` through external links and index its URL without crawling its content.

To prevent indexing, use:

```html
<meta name="robots" content="noindex">
```

Or use an HTTP response header:

```http
X-Robots-Tag: noindex
```

**Important:** Google must be able to crawl the page to read the `noindex` directive. If robots.txt blocks the page, Google cannot see that directive. 

[image](https://www.google.com/s2/favicons?domain=https://developers.google.com\&sz=32)

Google for Developers+1

## **5. How do you configure robots.txt in a React + Vite application?**

<details><summary>Show Answer</summary>


I would create a `robots.txt` file inside the `public` directory.

**Step 1: Project structure**

```plaintext
react-banking-app/
├── public/
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/
│   └── pages/
├── index.html
└── vite.config.ts
```

**Step 2: Configure robots.txt**

For a production website:

```txt
User-agent: *

Allow: /

Disallow: /admin/
Disallow: /internal/

Sitemap: https://bankingexample.com/sitemap.xml
```

**Step 3: Build the application**

```bash
npm run build
```

Vite copies the public assets into the build output directory.

**Step 4: Verify after deployment**

Open:

```plaintext
https://bankingexample.com/robots.txt
```

Check that the file is accessible and contains the expected production rules.

**Interview point:** I would also verify robots.txt after deployment because an incorrect production configuration could unintentionally prevent search engines from crawling the public website.


</details>

## **6. How do you prevent staging websites from appearing in Google search?**

<details><summary>Show Answer</summary>


Suppose we have two environments:

| Environment | URL                 | Requirement          |
| ----------- | ------------------- | -------------------- |
| Development | localhost:5173      | Not indexed          |
| Staging     | staging.example.com | Not indexed          |
| Production  | example.com         | Public pages indexed |

I would use the following approaches.

**Approach 1: Password protection — recommended**

Protect the staging environment using HTTP Basic Authentication, VPN, or an identity-aware access gateway.

Only authorized users should access the application.

**Approach 2: Add a noindex directive**

For a publicly accessible staging environment:

```html
<head>
  <meta name="robots" content="noindex, nofollow">
</head>
```

Alternatively, configure the server response:

```http
X-Robots-Tag: noindex
```

Do not block the page in robots.txt if you rely on Google reading its `noindex` directive.

**Approach 3: Environment-specific configuration**

For example, in Vite:

```typescript
// Example environment-specific metadata
const isProduction = import.meta.env.PROD;

if (!isProduction) {
  const meta = document.createElement("meta");
  meta.name = "robots";
  meta.content = "noindex, nofollow";

  document.head.appendChild(meta);
}
```

For a production-grade application, I would prefer configuring this in the HTML template or server response rather than relying on client-side JavaScript.

**Approach 4: Deployment verification**

- Ensure staging URLs are not included in the production sitemap.
- Do not link staging pages from public websites.
- Verify the staging `noindex` directive.
- Check Google Search Console if staging URLs have already been indexed.
- Use Google's removal process if already-indexed URLs need urgent removal.

[image](https://www.google.com/s2/favicons?domain=https://developers.google.com\&sz=32)

Google for Developers+1


</details>

## **7. Can robots.txt protect confidential banking information?**

No — not a security mechanism

<details><summary>Show Answer</summary>


No. robots.txt cannot protect confidential banking information because it only provides instructions to search engine crawlers.

Anyone can open:

```plaintext
https://bankingexample.com/robots.txt
```

They can see which paths are disallowed.

For a banking application, I would implement:

| Security requirement   | Implementation                                              |
| ---------------------- | ----------------------------------------------------------- |
| Authentication         | Verify user credentials on the backend                      |
| Authorization          | Role-based and permission-based access                      |
| API security           | Validate authorization on every protected API               |
| Session security       | Secure, HttpOnly, SameSite cookies                          |
| Data protection        | HTTPS and encryption                                        |
| Account access         | Verify the logged-in user's ownership of requested accounts |
| Confidential documents | Authenticate and authorize every download                   |

For example, even if someone manually enters:

```plaintext
https://bankingexample.com/account/12345
```

the backend must verify that the logged-in user is authorized to access account `12345`.

Never rely on hiding a React route or adding a robots.txt rule to protect customer data.

[image](https://www.google.com/s2/favicons?domain=https://developers.google.com\&sz=32)

Google for Developers+1


</details>

## **Quick interview revision**

| Question                         | Key answer                      |
| -------------------------------- | ------------------------------- |
| What is robots.txt?              | Crawler instructions            |
| Where in Vite?                   | `public/robots.txt`             |
| robots.txt vs sitemap?           | Crawling rules vs URL discovery |
| Does it prevent indexing?        | No, use `noindex`               |
| How to configure in Vite?        | Add file to public directory    |
| How to prevent staging indexing? | Authentication and noindex      |
| Does it protect banking data?    | No, use backend security        |

## **Senior-level scenario question**

**Interviewer:** You deployed a React banking application. After a few days, you discover that Google is indexing your staging environment. What would you do?

**Expected answer:**

1. Check the staging URLs in Google Search Console.
2. Immediately restrict public access using authentication or an access gateway.
3. Configure `noindex` for publicly accessible staging pages where appropriate.
4. Remove staging URLs from public sitemaps and links.
5. Request removal of already-indexed URLs if necessary.
6. Verify the configuration and add deployment checks to prevent recurrence.

**Official references for further preparation:**

- [Google – robots.txt documentation](https://developers.google.com/search/docs/crawling-indexing/robots/intro?rd=1\&visit_id=639264565880226243-3087559472\&utm_source=chatgpt.com)
- [Google – noindex documentation](https://developers.google.com/search/docs/crawling-indexing/block-indexing?es_p=4059497\&utm_source=chatgpt.com)
- [Google Search Console – Page indexing report](https://support.google.com/webmasters/answer/7440203?hl=en\&utm_source=chatgpt.com)
