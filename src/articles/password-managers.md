---
title: Password Managers: What a Breach Can and Cannot Steal
date: 2026-11-28
short: Three password managers reported security incidents in November 2026. Here is how a password manager protects your vault, what these breaches exposed, and what you should do about it.
---

**"Should I stop using my password manager?"**

In November 2026, three password manager vendors reported security incidents: **mSecure**, **1Password** and **pCloud Pass**.

My short answer is no. My long answer is this article.

Today, we are looking at **how a password manager protects your data**, what these three breaches actually exposed, and why the real lesson is not about encryption.

**How a Password Manager Works.**

A password manager stores all your credentials in an encrypted **vault**. You unlock it with one **master password**.

The important part is **where the encryption happens**. Good password managers use a **zero-knowledge** design: the vault is encrypted and decrypted **on your device**. The vendor stores only the encrypted data. It never receives your master password, so it cannot read your vault.

1Password adds a second element: a **Secret Key** of 34 characters, created on your device and never sent to the company. The master password and the Secret Key together form the encryption key. According to 1Password, an average password has about 40 bits of entropy, while the Secret Key has 128 bits.

This design has one clear consequence.

**If an attacker steals the vendor's servers, they steal locked boxes, not keys.**

**What Happened in November.**

- **mSecure:** on 3 November, mSeven Software warned current and former customers about an incident. According to reports, attackers stole an **encrypted customer database** from mSecure Cloud. Users were told to change their passwords, reset two-factor authentication and remove passkeys.
- **1Password:** an attacker took over an **employee's corporate GitHub account**. With it, they reached private repositories and injected code into backend services that collected customer account records. The stolen data included names, email addresses, account identifiers, authentication parameters and recovery tokens, plus internal source code. According to 1Password, **vaults and their encryption keys were not affected**.
- **pCloud Pass:** users received alerts about unknown devices that tried to connect, even with 2FA enabled. pCloud confirmed that a small number of email addresses were exposed and that attackers made login attempts. It says vault data stayed encrypted on users' devices.

In all three cases, the encryption held.

And this is where things become interesting.

**Locked Boxes Are Not Harmless.**

An encrypted vault is only as strong as the master password that protects it.

When attackers steal an encrypted database, as reported for mSecure, they can try to **crack it offline**. There is no lockout and no alert, and they have unlimited time. A long, unique master password makes this practically impossible. A short or reused one does not.

This is exactly why the 1Password design adds the Secret Key: even with the stolen authentication data, an attacker cannot brute-force the vault without a key that the company never stores.

**The Real Target: Trust.**

Look again at what the attackers actually stole: **email addresses, account identifiers, recovery tokens, source code**.

None of these opens a vault. But all of them help the next step: **phishing**.

An attacker who knows that you use a specific password manager, and who has your email, can send a very convincing "security alert" that asks you to "verify" your master password. pCloud said it clearly: it never asks for your master password or recovery words by email, phone or chat. No vendor does.

There is also a lesson for companies. The 1Password incident started with a **developer account**, not with the product. Source code and CI/CD access are the keys to the factory. **A security product is only as secure as the people and pipelines that build it.**

**Want More Security? Keep It Local.**

One more option: **do not put the vault in the vendor's cloud at all**.

A local password manager stores the vault as an encrypted file **on your own machine or device**. **KeePassXC**, for example, is free, open source and cloud-free: according to its website, no data is stored on remote servers.

The logic is simple. **A vendor breach cannot steal a vault that the vendor never had.** Remember the mSecure case: only users who synced with mSecure Cloud were reported as affected.

Local storage is not free of trade-offs:

- **Backups are your job:** if the device dies and you have no copy, the vault is gone.
- **Sync is your job:** if you copy the file to a cloud folder, it is in the cloud again, protected only by your master password.
- **Your device becomes the target:** malware on your machine is now the main risk, so keep it updated and protected.

For most people, a reputable cloud password manager is a good balance. **But if you want maximum control, keep the vault local.**

**What You Should Do.**

- **Keep using a password manager:** the alternative is reused passwords, which is far worse.
- **Use a strong master password:** long, unique and used nowhere else.
- **Protect the vault account with MFA:** prefer an authenticator app or a hardware key over SMS.
- **Distrust every "urgent" message about your vault:** go to the app directly, never through a link.
- **Consider a local vault:** if you want more security and can manage your own backups.
- **Choose vendors that explain their design:** zero-knowledge encryption, public security documentation and fast, transparent disclosure.

**Final Thoughts.**

Three incidents in one month can look like a failure of password managers. I see the opposite: the core design worked, and the attackers had to go around it.

But "around it" is where users and companies live: in inboxes, in GitHub accounts, in recovery flows.

**Encryption protects your vault. Only you can protect your master password.**

**References**

- BleepingComputer, *1Password customer data stolen after employee GitHub account breach*. [Read the article](https://www.bleepingcomputer.com/news/security/1password-customer-data-stolen-after-employee-github-account-breach/).
- SecurityWeek, *1Password Breach Exposes Customer Data, Internal Source Code*. [Read the article](https://www.securityweek.com/1password-breach-exposes-customer-data-internal-source-code/).
- BleepingComputer, *pCloud confirms password manager hack after suspicious login alerts*. [Read the article](https://www.bleepingcomputer.com/news/security/pcloud-confirms-password-manager-hack-after-suspicious-login-alerts/).
- BleepingComputer, *mSecure password manager hack prompts password reset warnings*. [Read the article](https://www.bleepingcomputer.com/news/security/msecure-password-manager-hack-prompts-password-reset-warnings/).
- KeePassXC, *Official website*. [Read the page](https://keepassxc.org/).
- 1Password Support, *About your Secret Key*. [Read the page](https://support.1password.com/secret-key-security/).

**#CyberSecurity #PasswordManager #ZeroKnowledge #Encryption #DataBreach #Phishing #SupplyChainSecurity #IdentitySecurity #MFA #OpenSource**
