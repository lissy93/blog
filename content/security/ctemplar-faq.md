---
title: CTemplar FAQ
date: 2021-05-15T17:38:05Z
status: unlisted
legacy:
  tokens: ['1256y5RE0i']
lineBreaks: true
---
## Index

- Web App
- Android App
	- How can I turn off notifications
- iOS App
- Account Management
	- How can I download my PGP key?
	- How can I add a new PGP key?
- Security Questions
- Troubleshooting
	- 2FA Code is not working
- Feature Requests

---

## Web App


---

## Android App


### Notifications are not showing in Android

In the Android app, go to Settings --> General Settings -> Notifications, and from here you can either enable or disable notifications.

If notifications are still not displaying, then please ensure that they have not been disabled in Android's settings. You can check this by going to your devices Settings --> Apps and Notifications --> See All Apps, then scroll down to CTemplar, and tap Notifications, and ensure that all toggle switches are set to on.


---

## iOS App

---

## Account Management

### How can I pay with Monero?


### How can I download my PGP key?
From your CTemplar account, go to **Settings** (the cog icon in the top-right), then **Signatures & Aliases**, and under the **Keys** section you can view and manage your GPG keys. Select that key that you wish to manage, and click the **Download** icon. When prompted, choose either **Public Key** or **Private Key**.

It is important that if you choose to download your private key, that you keep it very safe. Anybody who gets hold of it along with your password, will be able to decrypt and read your emails, as well as impersonate you through signing messages.

The password for your PGP private key is the same as that of your CTemplar account

### How can I add a new PGP key?
From your CTemplar account, go to **Settings** (the cog icon in the top-right), then **Signatures & Aliases**, and under the **Keys** section you can view and manage your GPG keys. From here you can either **Add a New Key** or **Import a Key**.

Note that if you choose to import an existing PGP key, you account will only be as secure as that key. So it's important to ensure that your private key has been generated and stored securely, and has a strong passphrase.

### How can I set up 2FA

Thanks for reaching out. For a step-by-step guide, please see: https://ctemplar.com/help/answer/setting-up-two-factor-authentication-2fa/
If you have any issues, or additional questions, feel free to get in touch again



---

## Security Questions

### Is metadata encrypted?
Thanks for reaching out- yes, 

### How long is my IP address stored?
IP addresses are not stored, they are stripped from logs, and any sent emails will be coming from the IP of CTemplars servers

---

## Troubleshooting

### 2FA Code is not working
Ensure that the date and time for the device that is running your authenticator is correct. Time-based one time passwords are calculated from your secret token (that you entered/ scanned during setup) and the devices current time stamp.


### Common Errors and Issues
- Failed to Save Mail Error
- Folders not loading
- Emails not sending
- Errors in emails

Solution 1 - Ask user to enable debugging mode
Thanks for reaching out, and apologies for any trouble this has caused you. To better help us diagnose this issue please enable debugging mode. This can be done from **Settings** under **General**, set **Report bugs** to **Enabled**. Then when the issue next occurs it will be reported to us along with the logs, and our technical team will look into it. Thank you for your help and ongoing patients, feel free to contact us again if you have any more issues.

Solution 2 - Ask for additional information
Thanks for reaching out, and apologies for any trouble this has caused you. I understand how frustrating it can be to encounter an issue, especially with something as vital as an email service. Would you mind sharing a few more details, so that our dev team can get it fixed? If you are using the mobile app, please ensure that it has been updated to the latest version.
What device and platform are you using? What steps did you take before encountering the issue?

Solution 3 - The issue is now fixed
Thanks for reaching out, the issue you've described has now been fixed. Please ensure that you are running the latest version of the mobile app, or for the web app, do a hard refresh: In Chrome and Firefox that's Ctrl + F5 in Windows or Linux, or Shift + Command + F5 on Mac OS. If you're still experience issues, please do get in contact again, and we will be happy to help.

---

## Feature Requests

Thanks for reaching out, 

- We plan on implementing this feature in the near future
- We have plans on implementing this feature in the future
- We don't yet have plans on implementing this, but I will send your suggesting onto our development team
- This unfortunately will not be possible to implement

---

## Additional Resources and Links

- CTemplar Help, via [CTemplar.com](https://ctemplar.com/help/)


<style>
h2, :scope h2 { font-size: 2rem; }
h3, :scope h3 { margin-bottom: 0;}
</style>


