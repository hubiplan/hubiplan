---
key: page.website_design
titel: Website › Design and colours
modul: website
rechte: [website.edit, webcontent.edit]
routen: [/webseite/gestaltung]
stichworte: [design, colours, gradient, logo, draft, preview, publish, design package, icon]
---

Under **Design and colours** you choose the look, colours and logo of the website. The colours usually come from the unit's appearance and can be adjusted here. Design has its own items in the menu: **Design and colours**, **Fine-tuning**, **Areas** and **Versions**; you put together the home page under Website › Home.

There are eight designs: Classic, Festive, Sidebar, Stage, Newspaper, Simple modern (white header, lots of white space, flat cards), Bold dark (dark header and footer, home page in bands of the club colour) and Club classic (crest on the left with name and extra line, menu bar in the club colour, footer with crest). Each design only sets fine-tuning controls differently; you can change everything further there.

## Assign colours

When assigning colours you choose a palette colour, white or dark for each place of the design (header, menu, decorative lines, footer, colour bands, date box). The header, footer, colour bands and decorative lines can also get a gradient from the appearance settings instead of a colour; the menu, buttons and date box stay single-coloured, and rounded edges show the first colour of the gradient.

Below, under **Text, surfaces and background**, you set the colour of body text, secondary text, surfaces (cards, table rows) and the page background. “Default” takes the colour ticked under **Used for** in Settings › Appearance, otherwise the design stays as it is; table rows then alternate with the surface colour; a chosen page background takes precedence over the “Background” control of the fine-tuning. If text on surfaces or background becomes hard to read (below 4.5 : 1), a notice appears.

There you also pick own colours for **Headings** and **Buttons**. They apply regardless of the heading style in the fine-tuning. A heading colour that would be hard to read on a light background is darkened by the website until it is readable; on coloured sections the text stays as it is.

## Draft and publishing

Changes to design, colours, fine-tuning, header image, areas and home page are a draft first: visitors keep seeing the previous version. At the top of each of these pages you then see “Unpublished changes”. **Publish** makes the draft public, **Discard** undoes all changes. On a wide screen, a preview on the right shows the real website with the draft; it reloads after every change. At the top you choose **Phone**, **Tablet** or **Desktop**, **Reload** reconnects the preview, **In a new window** opens it full size. On narrow screens the **Preview** button opens the website in a new window. Anyone you gave a preview link can see the draft as well.

## Browser icon

In the browser tab and on the phone home screen the website shows the unit's own icon, otherwise its coat of arms (square, with a transparent border). You set both under Settings › Appearance. Without an icon or coat of arms the website shows no icon of its own. Browsers often keep an old icon for a while; reloading the page helps.

## Own designs and house style

Under **Own designs**, **Save as own design** keeps the current state under a name: design, colour mapping, fine-tuning and area layouts, without texts, images and sections. The design appears as a tile next to the others; **Apply** puts it into the draft. Sub-units and the clubs of a federation see the designs of the unit above and can adopt them as well.

Platform administrators offer a design to all units with **Offer to all units as house style** and can fix individual controls in it. As long as a website has chosen this house style, these controls are locked in the fine-tuning; **Leave house style** lifts that again.

## Share a design

Under **Share design** you save a design as a ZIP file with **Save as package**. The package contains the styling, the layout of header, footer and home page and the colour defaults, but no coat of arms, texts or images.

Whoever manages the website can import a package under **Load design from package**, for example to keep the previous look when moving from WordPress. With a new **Short name** and **Name** it becomes an own design. **Check** lets HUBIplan check the package: no JavaScript, no content from other addresses, no imported HTML/Django templates, only permitted CSS rules. **Import** releases the design for this website.

It applies to your unit only, other clubs do not see it, and the short name only has to be unique within your unit. A unit can import up to ten designs of its own, each package at most 2 MB. Under **Imported designs** you see your designs and the installation designs released for you, marked “this unit only” or “whole installation”.

Platform administrators import a package for the whole installation (or, with **for this unit only**, like a club) and switch the release on and off for each website. Under **Designs of units** they see all designs that units imported themselves and can block them with **blocked**; a website with a blocked design then shows Classic. Importing, deleting and blocking are recorded in the unit's change log.

Design packages use maintained built-in layouts with custom CSS and colours. Imported HTML/Django templates are rejected. Legacy packages with such templates are quarantined and display Classic until replaced by a package without templates. Layout markup follows maintained components rather than freezing historic HTML.
