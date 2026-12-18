---
title: "DB Performance Tuning"
space: "Cloud"
url: "https://docs.frappe.io/cloud/performance-tuning"
updated: "2026-09-09"
---

This page consists of all the performance tuning options available to your site.

For more context, refer to:

- [MariaDB slow queries in your site](https://docs.frappe.io/cloud/faq/mariadb-slow-queries-in-your-site)
- [Compound (composite) indexes — MariaDB docs](https://mariadb.com/docs/server/ha-and-performance/optimization-and-tuning/optimization-and-indexes/compound-composite-indexes)

### **Add Database Index**

1. Click on the row containing the query you would like to analyze and the Normalized Slow Query dialog should open.  
![](/files/imagec41f4f.webp)
2. Click on the Analyze Query button and a toast should appear stating that the analyze query has started in the background.  
![](/files/image466b5e.webp)

> The above process might take time, anywhere between 10 seconds and 5 minutes, depending on how big the query is and how big the actual tables in the database are.

3. You won't be able to analyze multiple queries at once, because this process is rather CPU intensive. If you do so, you will be presented with the below warning.  
![](/files/image6ee5c9.webp)
4. Once the analyze query operation is completed, you will be able to see the suggested index.  
![](/files/imaged3151f.webp)

> If there is no suggested index, you will be shown the below message. There is nothing much you can do at this point apart from adding database indexes manually.
>
> ![](/files/imagefce334.webp)

5. Click on Apply Suggestion to add the suggested index. This will create an "Add Database Index" job, whose status you can track from the Jobs tab.  
![](/files/image0b79ef.webp)

> **Note:** You will be able to add only one index at a time for any given site.