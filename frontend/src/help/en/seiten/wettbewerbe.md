---
key: page.competitions
titel: Competitions
modul: competitions
rechte: [competitions.edit, results.edit]
routen: [/wettbewerbe, /wettbewerbe/statistik]
stichworte: [shooting, bird shooting, ranking, shoot-off, result]
---

Here you set up your own shooting competitions with individual and team scoring, record results and decide ties in a shoot-off. Bird shooting with prizes and external competitions where you only enter your places also belong here. Provisional results only become fixed when marked final. If the shooting sports module is not switched on, the page speaks neutrally of participants, scores, tie-break and on-site entry instead of marksmen, shots, shoot-off and range mode; the procedures are the same.

## Stand mode and camera

Stand mode stores private data for the verified account or complete stand credential, for at most twelve hours and never beyond the credential's expiry. Without reception, the same stand remains available in the same browser tab. An explicit server access denial ends offline access. Signing out or switching accounts removes this browser's stand cache. Send outstanding entries before signing out; signing out asks before discarding them. Revoked or expired access also removes unsent entries. The old cache without account binding is removed on first opening this version; a notice appears if it contained unsent entries. Browser storage does not replace a backup.

With stand access by link or QR code, the page removes the credential from the address and history right after opening and keeps it only in the open tab. Reloading still works, even offline; after closing the browser, the device needs the QR code again. **End stand access** at the top of stand mode removes the credential and the stand cache from this device, for example before you return a borrowed tablet. To block an access for all devices, end it in the competition setup.

In the live camera, the dashed circle shows where the outermost ring of the target should be; if the target has a black aiming area, a solid circle also shows where the black should be. On the card with five target faces (four corners and centre), the camera looks for all five and draws the circles around the ones it finds; it takes the picture once all five are straight, steady and fully in view. It does not need fixed card dimensions for this. This works the same in the browser and in the app.

## Setup

**Set up** separates **Basic data**, **Shooting conditions**, **Rankings** and **Output & sharing**. A target is selected by its image once per shooting round. Individual and centre-distance rankings can share the same recorded hits; unit rankings derive from an individual ranking. Facilities configured under [Competitions › Setup](/wettbewerbe/einrichtung) filter the target catalogue without removing existing selections. Targets with hit pattern, photo evaluation and bird shooting belong to the “Shooting sports” module; without it you enter results as values.

Under **Basic data** › **Event in the calendar** you link the competition to an event. The competition then takes the event's date, and empty place and description fields as well. If the event is moved later, the competition moves with it; competitions that are already final keep their date. If the dates still differ, a notice offers **Use the event's date**. If the event has binding registration, **Add registered people as starters** adds everyone registered: your own members as members, everyone else as a guest with their club; “adult” follows from the date of birth. Anyone already on the starter list is not added twice.

Changes to conditions or calculations require confirmation when results exist. Calculated results are recalculated, while manual totals remain and must be reviewed. After conditions change, stand mode requires the current setup and discards old offline entries. Finalising and reopening are available under **Evaluation** → **Competition and finalisation**.

## Names on the website

Members under 18 and members without a date of birth appear by name only with the consent “Competition results under 18”. Guests have no date of birth: tick “of age” when recording a new guest, otherwise the website shows “without name”. You can add this later under **Evaluation** in the section **Guests on the website**, also for closed competitions; prize winners entered by name only (for example after a starter was removed) are listed there too, and **Mark all as of age** handles a whole competition at once.

Under **Set up** → **Output & sharing** → **Publicly visible**, **prize places with names** publishes individual places up to the number of **prize places** configured for each scoring. Two prize places show places 1 and 2; five prize places show places 1 to 5. This also applies to the results block on the home page and to external competitions.

The results page shows the latest published competition directly; older competitions can be opened through links. Zero prize places show no individual places. Tied prize places are shown in full; existing consent and objections still apply. Unit and team rankings also show only their prize places, likewise with **only the scoring of subunits and teams**. All places appear only with **full ranking**.

## Address on the website

Results appear under a readable address made from title and year, such as `/ergebnisse/vereinsmeisterschaft-2027/`. You can choose it yourself under **Address on the website**; left empty, it follows the title again. Earlier addresses redirect.

If two people change the same ranking, shooting round or challenge trophy at the same time, the change saved first applies; the second person sees “The entry has been changed in the meantime. Please reload.”

## Personal results for connected clubs

Under **Evaluation** → **Result approval for connected clubs**, administrators with both
competition and peering management rights may explicitly assign otherwise unassigned
guest starters to an active downstream connection. Changes are audited and also
possible after completion; scores and places stay unchanged. An empty selection
revokes the local assignment. A starter already assigned to a unit uses that stable
assignment. Club names alone never authorize personal result sharing. The connection
must also allow the own-starters packet. Changes propagate on the next peering sync;
already received copies cannot reliably be recalled remotely.

## Lists and live tables

Name lists use a fixed alphabetical order: accented letters are placed with their base letter. Identical names keep their relative order when paging through the list.

On wide screens the live tables of the scorings (for example individual and unit ranking) appear side by side, on narrow screens one below the other. Live tables show an error and **Reload** even when the first request fails. Previously loaded rankings remain visible with a notice identifying the earlier state until updating succeeds.

## Statistics

Open **Competitions** › **Statistics** for participation, achievements and performance across
all members. Select a member for their personal statistics. The same view is available in
the member file under **Competitions**. Your own entries and results are under My area › Competitions.

Filter by year, competition type and scoring conditions. Average rings, rings per counted
shot and best results refer to the same recorded conditions. Different conditions have
separate averages; select a row to see the corresponding progress. Averages include the
number of valid results. The overall view also shows the equally weighted average of
personal member averages.

Only final results count. Missing values are not zero. Each person counts once per
competition. **Participations** counts all scored starts including guests and states how many
of them were guests; **Participating members** counts members only. Non-competing entries and
absent starters do not count as participations; **Participations** shows how many were not
counted. This is why the number of starters in the competition list can be higher. Wins and podium finishes count per individual standing. Team achievements
are not counted as personal wins. Chart values are also available as a table. Expand
**All starts and awards** to see ongoing competitions as well.
