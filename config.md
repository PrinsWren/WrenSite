# wren.be — Noticeboard Config

> Edit any value after the `:` and save (or commit on GitHub) to update your site.
> Lines starting with `>` or `#` are notes/headings and are ignored by the site.
> Use `\n` (or `<br>`, or indent the next line with 2 spaces) anywhere in a value to force a line break.
> Leave optional fields blank after `:` to hide them (like `currently_text`, `verse_text`, `iban`, or `reference`).

---

## Site & Profile
- domain: wren.be
- name: Wren
- default_language: auto
- photo: profile.jpg
- photo_position: left

> Upload photos into the `media/` folder (e.g. `media/profile.jpg`) and put the filename in `photo:`.
> `photo_position` accepts `left` or `right`. `default_language` accepts `auto`, `en`, or `nl`.

---

## Links
- blog_en: https://questing.wren.be/
- blog_nl: https://questende.wren.be/
- instagram: https://www.instagram.com/questingwren/
- youtube: https://www.youtube.com/@QuestingWren
- tiktok: https://www.tiktok.com/@questingwren

---

## Blog Cards
> Shared across both English and Nederlands views (each card stays in its own language).
> `language_tag_position` accepts `left` or `right`.
- language_tag_position: right
- blog_en_stamp: English
- blog_en_title: QuestingWren Blog
- blog_en_desc: Monthly blog sharing longer updates and my experiences following "quests" from above.
- blog_en_cta: Read posts →
- blog_nl_stamp: Nederlands
- blog_nl_title: QuestingWren Blog
- blog_nl_desc: Maandelijkse blog met langere updates en mijn ervaringen om "quests" van boven te volgen.
- blog_nl_cta: Lees berichten →

---

## Sponsor Info
- iban: BE71 9050 6599 5369
- name: Wiebren Prins
- reference: gift
- direct_link: false
- giving_url:

> Optional: set `direct_link: true` and fill in `giving_url` if you ever want "Sponsor me"
> to open an external giving page instead of showing the bank details popup.

---

## Contact Info
- email: Questing@wren.be
- stamp: BE
- direct_link: false
- form_url:

> Optional: set `direct_link: true` and fill in `form_url` to link to an external contact form.

---

## English Text

### Page & Category Labels
- page_title: wren.be — Noticeboard
- category_blog: Blog
- category_social: Social media
- category_why: Why
- category_more: More

### Intro & Welcome Note
- role: Following quests from God\n(a.k.a. missionary)
- welcome_kicker: Welcome!
- welcome_heading: Glad you stopped by my corner of the web.
- welcome_body: Here you can read my English and Dutch blogs, check out my social media, or find out how to get in touch and partner with my work.\nCurrently these are inactive as I work on finishing my schoolwork.
- currently_text: Currently: Finishing school before going on the next quest

### Social Media
- social_note_title: Short videos & updates
- social_note_body: On my Instagram, I take you along on the everyday adventure of becoming and being a missionary. The Reels are also reposted on YouTube & TikTok.

### Why (Bible Page)
> Add more bookmark tabs anytime by adding `verse_4_tab`, `verse_4_ref`, `verse_4_text` (etc.).
> Set `verse_default` to the tab number (1, 2, 3...) that opens first.
- verse_default: 3
- verse_1_tab: Go
- verse_1_ref: Matthew 28:18–20 (ESV)
- verse_1_text: And Jesus came and said to them, “All authority in heaven and on earth has been given to me. Go therefore and make disciples of all nations, baptizing them in the name of the Father and of the Son and of the Holy Spirit, teaching them to observe all that I have commanded you. And behold, I am with you always, to the end of the age.”
- verse_2_tab: Send me
- verse_2_ref: Isaiah 6:8 (ESV)
- verse_2_text: And I heard the voice of the Lord saying, “Whom shall I send, and who will go for us?” Then I said, “Here I am! Send me.”
- verse_3_tab: Sent
- verse_3_ref: Romans 10:14–15 (ESV)
- verse_3_text: How then will they call on him in whom they have not believed? And how are they to believe in him of whom they have never heard? And how are they to hear without someone preaching? And how are they to preach unless they are sent? As it is written, “How beautiful are the feet of those who preach the good news!”

### More Cards (Sponsor & Contact)
- sponsor_badge: Support
- sponsor_title: Sponsor me
- sponsor_desc: Interested in supporting my mission work financially or through prayer? Find all the info here.
- sponsor_cta: View support info →
- contact_badge: Postcard
- contact_title: Contact
- contact_desc: Have a question, want to invite me to share, or just want to say hello? Send me a message.
- contact_cta: Get in touch →

### Popups (Sponsor & Contact Details)
- sponsor_modal_kicker: Support & Partnership
- sponsor_modal_title: Partner with my mission work
- sponsor_modal_intro: My work is made possible by generous friends, churches, and monthly partners. Thank you for considering standing with me!
- iban_label: Bank / IBAN
- name_label: Name
- ref_label: Reference
- contact_modal_kicker: Say Hello
- contact_modal_title: Get in touch
- contact_modal_intro: Feel free to send an email anytime — whether you have questions, want updates, or just want to connect.
- email_label: Email

### Footer & Buttons
- footer_note: Thanks for visiting wren.be
- copy_btn: Copy
- copied_toast: Copied to clipboard!
- close_label: Close

---

## Nederlands Text

### Pagina & Categorie-labels
- page_title: wren.be — Prikbord
- category_blog: Blog
- category_social: Social media
- category_why: Waarom
- category_more: Meer

### Intro & Welkomstbriefje
- role: Quests volgen van God\n(m.a.w. zendeling)
- welcome_kicker: Welkom!
- welcome_heading: Fijn dat je even langskomt op mijn plekje online.
- welcome_body: Hier vind je mijn Nederlandse en Engelse blog, mijn sociale media en alle info om contact op te nemen of mijn werk te steunen.\nMomenteel wat inactief om mijn studies af te werken.
- currently_text: Nu bezig met: School afwerken voor ik op de volgende "quest" ga

### Social Media
- social_note_title: Korte video's & updates
- social_note_body: Op mijn Instagram neem ik je mee in het dagdagelijkse avontuur van zendeling worden en zijn. De Reels worden ook opnieuw gedeeld op YouTube & TikTok.

### Waarom (Bijbelpagina)
> Voeg later makkelijk extra tabjes toe met `verse_4_tab`, `verse_4_ref`, `verse_4_text` (enz.).
> Kies met `verse_default` welk tabnummer (1, 2, 3...) standaard open staat.
- verse_default: 3
- verse_1_tab: Ga heen
- verse_1_ref: Mattheüs 28:18–20 (HSV)
- verse_1_text: En Jezus kwam naar hen toe, sprak met hen en zei: Mij is gegeven alle macht in hemel en op aarde. Ga dan heen, onderwijs al de volken, hen dopend in de Naam van de Vader en van de Zoon en van de Heilige Geest, hun lerend alles wat Ik u geboden heb, in acht te nemen. En zie, Ik ben met u al de dagen, tot de voleinding van de wereld. Amen.
- verse_2_tab: Zend mij
- verse_2_ref: Jesaja 6:8 (HSV)
- verse_2_text: Daarna hoorde ik de stem van de Heere. Hij zei: Wie zal Ik zenden? Wie zal er voor Ons gaan? Toen zei ik: Zie, hier ben ik, zend mij.
- verse_3_tab: Gezonden
- verse_3_ref: Romeinen 10:14–15 (HSV)
- verse_3_text: Hoe zullen zij dan Hem aanroepen in Wie zij niet geloven? En hoe zullen zij in Hem geloven van Wie zij niet gehoord hebben? En hoe zullen zij horen zonder iemand die predikt? En hoe zullen zij prediken, als zij niet gezonden worden? Zoals geschreven staat: Hoe lieflijk zijn de voeten van hen die vrede verkondigen, van hen die het goede verkondigen!

### Meer-kaarten (Sponsor & Contact)
- sponsor_badge: Steun
- sponsor_title: Sponsor mij
- sponsor_desc: Wil je mijn zendingswerk financieel of in gebed ondersteunen? Hier vind je alle gegevens.
- sponsor_cta: Bekijk steuninfo →
- contact_badge: Postkaart
- contact_title: Contact
- contact_desc: Heb je een vraag, wil je me uitnodigen om iets te delen, of gewoon even hallo zeggen?
- contact_cta: Neem contact op →

### Pop-ups (Sponsor- & Contactgegevens)
- sponsor_modal_kicker: Steun & Partnerschap
- sponsor_modal_title: Bouw mee aan mijn werk
- sponsor_modal_intro: Mijn werk wordt mogelijk gemaakt door betrokken vrienden, kerken en vaste gevers. Super dankbaar voor iedereen die meedraagt!
- iban_label: Bankrekening / IBAN
- name_label: Naam
- ref_label: Mededeling
- contact_modal_kicker: Hallo zeggen
- contact_modal_title: Neem contact op
- contact_modal_intro: Stuur gerust een mailtje — of je nu een vraag hebt, op de hoogte wilt blijven of gewoon even wilt bijpraten.
- email_label: E-mail

### Voettekst & Knoppen
- footer_note: Bedankt voor je bezoek aan wren.be
- copy_btn: Kopieer
- copied_toast: Gekopieerd!
- close_label: Sluiten
