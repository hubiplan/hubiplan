---
key: page.material
titel: Manage equipment
modul: material
rechte: [material.view]
routen: [/material]
stichworte: [Inventory, Equipment, Location, Photo, Image, Recurring events]
---

Equipment & rooms › **Equipment** lists the items belonging to your active unit. Search by name, description
or address. Use the filters to include retired items or open the recycle bin.

![Equipment list with locations and condition](bild:material-liste)

With editing permission, create an item with a name, short description, purpose or event,
and location. The default location type is **With a member**. Select an accessible member
or enter a complete address. Everyone with
equipment viewing permission in this unit can see manually entered addresses. Save a new item with **Save**. Changes to an existing item save themselves; **Close** returns to the view.

## In detail

The form is divided into basic data, location and condition, with labels above the fields.
To select members, events, tasks or documents, enter at least two characters in **Search choices**.
A result menu opens below the field; choose the matching entry. There is no separate permanent menu.

![Equipment form with grouped input fields](bild:material-formular)

On the detail page, add, replace or remove an **Equipment photo**. JPEG, PNG and WebP
files up to 10 MB are accepted. Image metadata is removed. Viewing the image requires
equipment access.

Link multiple events, recurring series, tasks and documents. For a series, select the
whole series, one occurrence or an exclusion. An occurrence is identified by its original
start, even when rescheduled. If the recurrence rule changes, review and update its links.
Upcoming uses describe demand; they are not binding reservations.

Private tasks and inaccessible documents remain hidden. **Create a task for this item**
opens the task form and links the item when saved. Completing a transport task does not
change the location automatically: confirm the new location using **Edit**.

Under **History**, undo your most recent change if current permissions and linked objects
allow it. History and recycled items are retained for 30 days. Retiring an item preserves
its links; resolve open tasks and future uses first.

If the facilities module is enabled, the location can also be **In a facility**, for example
the clubhouse cellar. Use **Belongs to** to link an item to a facility, for example a key kept
by a member.

## Issue and maintenance

Any material can be issued to a member, for example a uniform jacket, shirt, instrument or key.
In the **Issue and maintenance** card choose **Issue**, search for the member (or, for a guest,
just enter a name) and set the return date. The location changes to the member. **Take back**
restores the previous location and records the condition. **Record maintenance** stores the
date, condition, note and next due date. Size or model is kept under **Edit**. Issued material
cannot be deleted; issues and maintenance are not undone through the history.
