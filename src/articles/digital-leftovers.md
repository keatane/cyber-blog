---
title: Digital Leftovers: When Forgotten Domains and Mailboxes Work for Attackers
date: 2026-12-01
short: An expired domain behind Xerox printer QR codes and a forgotten student mailbox behind fake bomb alarms in Italian schools. Why the assets you forget become the assets attackers use.
---

**"Scan the QR code for service."**

It is a label you see on thousands of office printers. Nobody thinks about where it goes.

In the UK, some Xerox customers found out. The QR codes on their printers now point to a website with adult content.

Nobody hacked Xerox. Nobody hacked the printers. **A domain simply expired, and somebody else registered it.**

Today, we are looking at **digital leftovers**: domains, links and mailboxes that an organisation stops using but never removes. And at why attackers love them.

**What Happened at Xerox.**

The service labels on some Xerox printers in the UK carry QR codes to an old domain. The domain came from **Arena Group**, a company that Xerox acquired in 2020.

The domain expired. On 12 October 2026, a new owner registered it. According to BleepingComputer, it now serves Chinese-language adult content.

Xerox said that the domain "is no longer associated with Xerox" and that this is **not the result of a compromise**. It tells customers not to use the QR codes, and it is replacing the labels. One reader told BleepingComputer that a "couple hundred" printers in a single organisation had the labels.

Technically, Xerox is right: there was no breach.

And this is exactly the problem.

**The Domain Expired. The Trust Did Not.**

A domain is not only an address. It carries **trust**: printed labels, links in documents, email history and a clean reputation with security filters.

When the owner lets it go, the trust stays in the world. **Whoever registers the domain next receives all of it, for the price of a registration.**

Today it is adult content. Tomorrow, the same QR code could open a fake "Xerox support" page that asks for a login. A printed label cannot be patched.

This is not an isolated case. In November, The Register reported that a UK consultancy found **93 links on the websites of 26 UK public bodies** that lead to casino promotions. The cause: domains of defunct Local Enterprise Partnerships, which expired and were reused.

**The Mailbox Nobody Closed.**

The same logic applies to email accounts.

On 11 November 2026, about **6,300 Italian schools** received an email that announced a bomb in the building. Many schools were evacuated. It was a false alarm.

Where did the email come from? According to Geopop, from an account of **Da-Yeh University in Taiwan**. The account belonged to a **former student**. It was compromised a long time before, and nobody had closed it.

Think about what this gives an attacker:

- **A real domain:** a university address, not a suspicious free mailbox.
- **A good reputation:** the domain passes many spam and authentication checks.
- **No owner watching:** a former student does not read the inbox and does not see the alerts.

The recipient list was probably public too: the Italian Ministry of Education publishes the email and PEC addresses of state schools as open data.

The university noticed the abnormal volume of outgoing mail and suspended the account. But by then, the emails were already in thousands of inboxes.

**Red and Blue View.**

For an attacker, digital leftovers are **cheap and quiet**. There is no exploit, no malware, no alert. You register an expired domain or buy old credentials, and you inherit someone else's reputation.

For a defender, the challenge is **visibility**. You cannot protect an asset that is not in your inventory. Domains from acquisitions, mailboxes of people who left, links in old PDFs and QR codes on hardware: they are all part of the attack surface, even when nobody remembers them.

**What You Should Do.**

- **Inventory your domains:** include those from acquisitions, campaigns and old projects.
- **Do not let them expire:** keep renewing important or printed domains for years. A domain is cheaper than an incident.
- **Redirect, then retire:** keep legacy domains alive with a redirect to your main site until nothing points to them.
- **Close accounts in the offboarding process:** this applies to employees, contractors, students and alumni. Disable, then delete.
- **Monitor outgoing mail:** an unusual spike from a dormant account is a strong signal.
- **Audit what you printed:** QR codes on labels, manuals and posters are links you cannot update.

**Final Thoughts.**

We spend a lot of effort to protect what we use every day. Attackers know this, so they look at what we stopped using.

**In cyber security, forgetting an asset does not remove it. It only removes the owner.**

**References**

- BleepingComputer, *Xerox replacing UK printer QR labels after old domain serves porn*. [Read the article](https://www.bleepingcomputer.com/news/security/xerox-replacing-uk-printer-qr-labels-after-old-domain-serves-porn/).
- The Register, *Stale links on UK public sector websites direct visitors to gambling dens*. [Read the article](https://www.theregister.com/public-sector/2026/11/26/stale-links-on-uk-public-sector-websites-direct-visitors-to-gambling-dens/5312049).
- Geopop, *Falsi allarmi bomba alle scuole: come è stata diffusa la mail a migliaia di istituti*. [Read the article](https://www.geopop.it/falsi-allarmi-bomba-alle-scuole-come-e-stata-diffusa-le-mail-a-migliaia-di-istituti/).
- Domani, *Allarmi bomba via email in più di seimila istituti*. [Read the article](https://www.editorialedomani.it/fatti/allarmi-bomba-via-email-nelle-scuole-di-tutta-italia-evacuati-decine-di-istituti-hacker-studenti-lv7eidpa).

**#CyberSecurity #AttackSurface #DomainSecurity #ExpiredDomains #QRCode #Phishing #EmailSecurity #IdentityManagement #AssetManagement #ThreatIntelligence**
