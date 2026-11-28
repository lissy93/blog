---
title: Setting up Borg Backups 🗄️
date: 2023-04-13T17:26:18Z
status: unlisted
legacy:
  tokens: ['htdHccO6hG']
lineBreaks: true
---



























## Step 1 - Install Dependencies

As mentioned, we'll be using Borg Backup and Borgmatic. So let's get those installed, for Debian / Ubuntu it would be:

```
sudo apt install borgbackup borgmatic
```

---

## Step 2 - Generate SSH Key Pair

If you've not already got an SSH key for your server, you'll need to generate one now.

Run `ssh-keygen -t ed25519 -a 100`

Then make note of your public key, stored in `~/.ssh/[keyname].pub`

---

## Step 3 - Create a Repo in BorgBase

Now head over to [BorgBase](https://www.borgbase.com/) (or whichever service you're going to use to store backups), and create a new repo. When prompted, paste the public SSH key generated in the previous step, give your repo and name and choose the location.

---

## Step 4 - Add Borgmatic Config File

Next we're going to configure are backup options. With Borgmatic, this is done with a single config file where you specify which files/directories get backed up, the encryption passphrase, how much version hidtory to store, as well as any notification and health check preferences

Start by generating the default template, by running: `generate-borgmatic-config`

This will have created a YAML config file at `/etc/borgmatic/config.yaml`. All you need to do now, is edit it with your preferences (repo, files to backup, passphrase, etc).

Once you've finished editing the file, run `validate-borgmatic-config` to ensure it's valid.

---

## Step 5 - Initialize and Make First Backup

We're now ready to initialize our repository. Run the following command:

```
borgmatic init --encryption repokey-blake2
```

After that, you can go ahead and make your first backup!

```
borgmatic
```

---

## Step 6 - Automating with a Cron Job

If you're backing up files outside the userspace, then Borgmatic requires sudo permissions.
Therefore, we'll first need to edit the sudoers file, to allow Borgmatic to be run without a password.

Run `sudo visudo` to open the `/etc/sudoers` file, then paste the following line (updating your username, and if needed, the path to Borgmatic (`where borgmatic`))

```
my-username ALL=(root) NOPASSWD: /usr/bin/borgmatic
```

Now we can setup a cron job, to run our backups every night. Run `crontab -e`, and paste:

```
0 0 * * * sudo borgmatic
```

---

## Step 7 - Testing and Restoring from Backups