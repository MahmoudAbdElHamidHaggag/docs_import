---
title: "Customizing Knowledge Base"
space: "Helpdesk"
url: "https://docs.frappe.io/helpdesk/knowledge-base-settings"
updated: "2026-11-25"
---

These settings control who can read the knowledge base, what its home page shows, and the links in its header and footer.

Open the settings in one of two places:

- In the agent portal, click your brand name at the top left, then **Settings → Knowledge Base**.
- In the customer portal, open the account menu, then **Settings → Knowledge Base**. **Settings** does not show on a phone.

Both places show the same form. It has four tabs: **Home page**, **Header**, **Footer** and **Advanced**. The **Access** switches are in **Advanced**.

![IMG](/files/kb-settings-home-full.png)
*Settings → Knowledge Base*


| Setting                              | Saved in                                                    |
| ------------------------------------ | ----------------------------------------------------------- |
| **Make knowledge base public**       | `public_knowledge_base` in **HD Settings**                  |
| **Allow guests to vote on articles** | `allow_anonymous_article_voting` in **HD Settings**         |
| **Title** and **Subtitle**           | `banner_title` and `banner_subtitle` in **HD Settings**     |
| **Pinned categories**                | `pinned` and `pinned_order` in each **HD Article Category** |
| **Pinned articles**                  | `pinned` and `pinned_order` in each **HD Article**          |
| **Banner**                           | `banner_preset` and `banner_image` in **HD Settings**       |
| **Show Raise a ticket button**       | `hide_raise_ticket_button` in **HD Settings**, inverted     |
| **Quick links**                      | The **HD Form Script** called "Knowledge Base Quick Links"  |
| **Show footer**                      | `show_footer` in **HD Settings**                            |
| **Tagline** and **Copyright**        | `footer_tagline` and `footer_copyright` in **HD Settings**  |
| **Link columns**                     | `footer_items` in **HD Settings**                           |
| **Social links**                     | `social_links` in **HD Settings**                           |


The switches save as soon as you change them. Pinned categories and pinned articles save when you click **Save** in their dialog. The title, the subtitle, the banner, the quick links, the footer content, and the changes that you make from the **⋯** menu of a pinned row wait for you to click **Save** at the top of the form. **Save** and **Preview** show there only while you have unsaved changes. While you have unsaved changes, the settings do not close. If you change to another tab, Helpdesk asks you to confirm, and then discards the changes.

Customer portal pages that are open get the new settings without a reload.

![IMG](/files/kb-settings-tabs.mp4)
*Pick a banner, add a quick link and save*

If done correctly, this is how the landing page for your customers would look.

![IMG](/files/portal-guest-homef187b6.png)
*Home page for a visitor who is not logged in*

## Access

### Make Knowledge Base Public

In the **Advanced** tab, turn on **Make knowledge base public**.

![IMG](/files/kb-settings-advanced-full.png)
*Settings → Knowledge Base → Advanced*

When this switch is off, a visitor who is not logged in goes to the login page. When it is on, anyone on the internet can read **Public** articles without logging in. Visitors see a **Log in** button in the header so that they can sign up and continue their journey on the knowledge base.

> Turning on this switch does not change any article. Only articles with the **Visibility** **Public** become readable by visitors who are not logged in. To change the access of articles, see [Knowledge Base](https://docs.frappe.io/helpdesk/knowledge-base#choose-who-can-read-an-article).The switch is off by default.

### Allow Guests to Vote on Articles

When this switch is on, visitors who are not logged in can mark an article as helpful or not helpful. Each vote is an **HD Article Feedback** record. A reader can change their vote up to **5 times an hour** on one article. Helpdesk tells one visitor from another with a browser cookie. The cookie is set only when the visitor votes. When this switch is off, visitors do not see the feedback buttons.

The switch is off by default. You can turn it on only when the knowledge base is public. If the knowledge base is private, the switch turns back off and Helpdesk shows "Knowledge base must be public". In Desk, HD Settings refuses to save the change.

## Customize Home Page

The **Home page** tab holds the title, the subtitle, the banner and the pins of the knowledge base home page.

### Title and Subtitle

The **Title** is the heading in the banner. The **Subtitle** is the text under it. When the title is empty, the home page shows "Here's what might help". When the subtitle is empty, the home page shows "Explore answers to frequently asked questions." When **HD Settings** has a brand name, the default subtitle ends with "about <brand name>".

### Pinned Categories

When you pin categories, the knowledge base home page shows only the pinned categories, in the order you set. Readers click **View all** to open the **All categories** page. When no category is pinned, the home page shows all categories in alphabetical order.

1. Under **Pinned categories**, click **Add category**. The dialog lists the pinned categories under **Pinned** and the rest under **Other categories**.
2. To pin a category, click its pin icon, or drag it to **Pinned**. To find a category, type in **Search categories to pin**.
3. To unpin a category, click its unpin icon, or drag it to **Other categories**.
4. Drag the pinned categories into the order you want. On a touch screen, press and hold a category before you drag it.
5. Click **Save**.

![IMG](/files/kb-pinned-categories-dialog-full.png)
*The Pinned categories dialog, with a search*

**Reset changes** puts the dialog back to the saved pins. If you close the dialog with unsaved changes, Helpdesk asks you to confirm.

Only categories can be pinned. Subcategories are not in the list. When a pinned category becomes a subcategory, Helpdesk unpins it.

Each category shows its access: **Public** or **Customers**. The access comes from the published articles in the category and its subcategories. When the category has no published article, its drafts decide it. It shows **Mixed** when the articles have different access. A category whose articles are all **Private** is not in the list, because customers cannot see it. If such a category is already pinned, it stays in the list so that you can unpin it.

The pinned categories also show in a table under **Pinned categories**. To change their order, drag a row by its handle, or use **Move up** and **Move down** in the **⋯** menu of the row. To unpin a category, click **Unpin** in the **⋯** menu. Then click **Save** at the top of the form.

### Pinned Articles

Pinned articles show in the **Featured** tab of the knowledge base home page, in the order you set. You can pin up to 5 articles.

1. Under **Pinned articles**, click **Add article**. The dialog lists the pinned articles under **Pinned** and the rest under **Other articles**.
2. To pin an article, click its pin icon, or drag it to **Pinned**. To find an article, type a word from its title in **Search articles to pin**.
3. To unpin an article, click its unpin icon, or drag it to **Other articles**.
4. Drag the pinned articles into the order you want.
5. Click **Save**.

![IMG](/files/kb-pinned-articles-dialog-full.png)
*The Pinned articles dialog, with a search*

The dialog lists only published articles that are not **Private**, in alphabetical order. It shows the first 100. Search to find the rest. When 5 articles are pinned, the **Add article** button is disabled. In the dialog, Helpdesk shows "You can pin up to 5 articles" and does not pin another.

You can also pin an article from its own page. See [Pin an Article](https://docs.frappe.io/helpdesk/knowledge-base#pin-an-article). In the table under **Pinned articles**, drag a row, or use the **⋯** menu of the row to **Move up**, **Move down** or **Unpin** the article. Then click **Save** at the top of the form.

When you unpublish a pinned article, archive it or change its access to **Private**, Helpdesk unpins it. Pinning does not change the [weight](https://docs.frappe.io/helpdesk/knowledge-base#article-weight) of an article.

### What the Home Page Shows

While at least one pinned article is readable by the reader, the articles section of the home page has the tabs **Featured** and **Popular**. **Featured** opens first and lists the pinned articles in your order. When no article is pinned, the tabs are **Popular** and **Latest**.

Each reader sees only the pinned articles that they can read. Visitors who are not logged in see only **Public** articles. Agents also do not see **Private** articles in **Featured**.

The number of categories on the home page changes the layout:


| Categories on the home page | Layout                                                                                                                                                                                                                          |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1                           | The home page shows the articles of that category and its subcategories directly, without tabs. Pinned articles show above them under **Featured**. If you pinned the category and other categories exist, it shows up to 5 articles and a **View all categories** button. If it is the only category, it shows all its articles. |
| 1, with two or more subcategories | The home page shows the subcategories as cards. The articles section lists the articles of the category and its subcategories.                                                                                            |
| 2                           | Two columns.                                                                                                                                                                                                                    |
| 3 or more                   | A grid of three columns on large screens.                                                                                                                                                                                       |


The home page shows categories only. Readers open a subcategory from the page of its category.

### Banner

The banner shows behind the search bar on the knowledge base home page. Select **None**, a pattern (**Lines**) or a color (**Gray**, **Blue**, **Violet**). The default is **Lines**. You can also click **Upload image** to use your own image. Use an image of at least 1440 × 240 pixels, for example a PNG or JPG file. After an upload, the button changes to **Replace image**. The banner must be an uploaded file: HD Settings refuses a link to an image on another site, because every visitor loads it.

![IMG](/files/kb-settings-banner-full.png)
*Settings → Knowledge Base → Home page → Banner*

An image takes priority over a color. To remove the image, click the **X** on the image swatch. If the image is the current banner, the banner changes to **None**. Click **Save** to keep the change. Banner images are public files, because visitors who are not logged in also load them.

## Header

### Show Raise a Ticket Button

When this switch is on, logged-in users see a **Raise a ticket** button at the top right of every knowledge base page. The button opens the new ticket form. Agents see it too. Visitors who are not logged in do not.

The switch is on by default, also on sites that upgraded from an older version.

### Quick Links

Quick links show at the top right of every knowledge base page. Use them for your website, your documentation or your social pages.

1. Click **Add link**. The button is disabled while a row has no label or no URL.
2. Enter a **Label**, for example "Contact sales".
3. Enter a **URL**. Use a web address, a `mailto:` link, or a path that starts with `/`.
4. To open the link in a new tab, select **Open in new tab**.
5. Click **Save**.

![IMG](/files/kb-settings-header-full.png)
*Settings → Knowledge Base → Header*

Links to GitHub, YouTube, X, LinkedIn, Discord, Slack, Facebook, Instagram and Reddit show as icons. On a phone, text links move into the logo menu.

Helpdesk saves the quick links as an **HD Form Script** called "Knowledge Base Quick Links". Each save writes the whole script again, so do not change this script by hand. Use your own form script for custom code.

## Footer

The footer shows at the bottom of every knowledge base page: the home page, **All categories**, category pages and articles. Use it for links to your website, your legal pages and your social profiles.

![IMG](/files/kb-footer-portalb49489.png)
*Knowledge base footer with three link columns*

### Show Footer

1. Open **Settings → Knowledge Base**.
2. Click the **Footer** tab.
3. Turn on **Show footer**.

The switch saves at once. The other footer settings show only while the switch is on. The switch is off by default.

The footer shows your logo and brand name, the same as the header. It shows them also when all other footer settings are empty. Visitors who are not logged in see the footer only when the knowledge base is public.

![IMG](/files/kb-footerbd4955.mp4)
*Turn on the footer, add a column and a social link, and save*

### Tagline and Copyright

The **Tagline** shows under your logo. Line breaks in the tagline show in the footer. The **Copyright** shows at the bottom of the footer, for example "© 2026 Your company".

![IMG](/files/kb-footer-settings-full.png)
*Settings → Knowledge Base → Footer*

### Link Columns

A link column is a title with a list of links under it. The columns show side by side, to the right of your logo. On a phone, they show under your logo. You can add up to 4 columns.

To add a column:

1. Click **Add column**.
2. Enter a **Column title**, for example "Company".
3. Enter the **Label** and the **URL** of the first link in the column. Use a web address, a `mailto:` link, or a path that starts with `/`.
4. To open the link in the same tab, turn off **Open in new tab**. It is on by default.
5. Click **Add column**.

![IMG](/files/kb-footer-add-column-full.png)
*The Add column dialog*

To add a link to a column, click **Add link** in the row of that column. Fill in the dialog and click **Add link**.

Each link shows as a chip in the **Links** cell of its column:

- To edit a link, click its chip. Change the link and click **Done**.
- To remove a link, click the **X** next to its chip. When you remove the last link of a column, Helpdesk removes the column too.
- To change the order of the links, drag a chip. You can also drag a chip into another column.

To rename a column, change its title in the table. To change the order of the columns, drag a row by its handle, or use **Move up** and **Move down** in the **⋯** menu of the row. To delete a column and its links, click **Delete** in the **⋯** menu and confirm.

When there are 4 columns, the **Add column** button is disabled. Each column needs a title, and each title must be different. Otherwise, **Save** shows "Each column needs a title" or "Each column needs a different title".

### Social Links

Social links show as icons under your tagline.

1. Under **Social links**, click **Add link**. The button is disabled while a row has no label or no URL.
2. Enter a **Label**, for example "GitHub". The label shows when a reader holds the pointer over the icon.
3. Enter a **URL**.
4. To open the link in a new tab, select **Open in new tab**.

![IMG](/files/kb-footer-social-links-full.png)
*Link columns and social links*

Links to GitHub, YouTube, X, LinkedIn, Discord, Slack, Facebook, Instagram and Reddit show as icons. A link to another site shows as text, and the text does not show on a phone. To change the order of the links, drag a row by its handle, or use the **⋯** menu of the row.

### Save the Footer

The tagline, the copyright, the columns and the social links wait for you to click **Save** at the top of the form. Click **Preview** to see them on the knowledge base home page before you save.

### Footer Without Columns

When the footer has no link columns, it uses one row. Your logo and the tagline show on the left. The copyright and the social icons show on the right. When there is no copyright, the tagline shows on the right in its place.

![IMG](/files/kb-footer-compact4c14c3.png)
*Footer without link columns*

## Preview Your Changes

After you change the banner, the quick links, the footer or the order of the pins from the **⋯** menu, click **Preview**. The knowledge base home page opens in a new tab with your unsaved changes. In the preview, the quick links show without the links from other form scripts.



Closing the preview tab does not discard your changes. Click **Save** to keep them. To discard them, leave the **Knowledge Base** tab and confirm.

## Add Custom Buttons and Links with a Form Script

An **HD Form Script** with **Apply to knowledge base** turned on runs on every knowledge base page, for every reader. It also runs for visitors who are not logged in when the knowledge base is public. Use it to add buttons and links to the header.

1. In Desk, open **HD Form Script** and click **Add HD Form Script**.
2. Turn on **Apply to knowledge base** and **Enabled**.
3. Write a `setupForm` function that returns `actions`, `links`, or both.

```js
function setupForm() {
  return {
    links: [
      { label: "Status page", url: "https://status.example.com", open_in_new_tab: true },
    ],
    actions: [
      {
        label: "Contact sales",
        onClick: () => window.open("https://example.com/contact", "_blank"),
      },
    ],
  };
}
```

`actions` use the same format as [Custom Actions](https://docs.frappe.io/helpdesk/custom-actions). On small screens, the buttons move into the **⋯** menu. A link shows only when it has a label and a URL that is a web address, a `mailto:` link or a path that starts with `/`. If a script fails, the page shows "A form script on this page failed to run".

## FAQ

### Why does the home page show every category?

No category is pinned, or no pinned category has an article that the reader can read. Pin a category that has a published article with the right access.

### Why does a pinned category not show on the home page?

A category shows only when it has a published article that the reader can read. Publish an article in the category, or check the access of its articles.

### Why can I not pin a category?

The category is a subcategory, or all its articles are **Private**. Subcategories cannot be pinned, and customers cannot see a Private category, so neither is in the **Add category** dialog. Make the subcategory a category, or change the access of an article in the category to **Customers** or **Public**.

### Why does the home page not show the Featured tab?

No article is pinned, or the reader cannot read any pinned article. Pin a published article with the access **Public** or **Customers**. Visitors who are not logged in see only **Public** pinned articles.

### Why did an article leave the pinned list?

Someone unpublished it, archived it, or changed its access to **Private**. Helpdesk unpins these articles because customers cannot read them. Publish the article with the access **Public** or **Customers** and pin it again.

### Why do visitors not see the footer?

The knowledge base is private, or **Show footer** is off. Turn on **Make knowledge base public** in the **Advanced** tab, and **Show footer** in the **Footer** tab.
