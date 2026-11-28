---
title: How to Sign Commits with GPG
date: 2022-09-30T13:11:02Z
status: unlisted
legacy:
  tokens: ['hqeCTdPZHj']
lineBreaks: true
---
If you your commits are not signed, then [anyone can impersonate you](https://medium.com/@pjbgf/spoofing-git-commits-7bef357d72f0). A malicious internal user can spoof commits by just updating their git config name + email, and the local accounts username, and then committing + pushing potentially malicious or obfuscated code.


The solution is to use verified commits, by signing them with your GPG key.

For a commit to be verified, it must:
- Be signed with a valid GPG key
- The committer’s public key must have been uploaded to their GitLab account
- Your Git config email must match one of the verified emails on your GitLab account
- Your GPG key's email must match one of the verified emails on your GitLab account


## How-To Sign Commits with GPG


#### Generate a Key

If you haven't already got it installed, you'll need GnuPG. For Windows there is the [GPG4Win](https://gpg4win.org) bundle, for MacOS the easiest tool is the [GPG Tools GUI](https://gpgtools.org/) along with `brew install gpg`, and for Linux use your package manager to install `gnupg`, or use a GUI of your choice. For more info, take a look at [GnuPG](https://gnupg.org).

To generate a GPG key pair, either use the GUI tool, or run: `gpg --full-gen-key`.

When prompted, select 4096-bit, enter your Galaxy email address (or the verified email on your GitLab account) and choose a **strong** password. Select an expiry date, such as 2 years (you can extend this further later).

Once your key is generated, export it, and keep a backup **somewhere safe**.


#### Exporting Public Key

Once your GPG key-pair is generated, you'll need to export your **public key** to GitLab.
Run: `gpg --list-secret-keys --keyid-format LONG <you>@galaxydigital.io`

You should get an output like this:

```
sec   rsa4096/3D0EA6XXXXXXXXED 2021-10-06 [SC] [expires: 2025-10-06]
      CFA96DCFB770DFE56A815C2C3D0EA672EE9945ED
uid                 [ultimate] Alicia Sykes (Work key, Galaxy) <alicia.sykes@galaxydigital.io>
ssb   rsa4096/28E302XXXXXXXXF8 2021-10-06 [E] [expires: 2022-10-06]
```

Using the `sec` part of the output, you can then export your full armoured public key, with `gpg --armor --export [key ID]`. For example, using the above output, you'd run: `gpg --armor --export 3D0EA6XXXXXXXXED`, and copy the result to your clipboard.

#### Adding to GitLab

Next you'll need to add this key to your GitLab account, so go ahead and login. 

The head over to user settings (click your avatar, in the top-right corner, then Settings). On the sidebar you should see an option called GPG Keys.

Click Add New Key, and in the big empty input field paste in your public key (the output from the previous step)


#### Associate your Git Config with your GPG Key

There's one last step, and that is to add your GPG public key to the `signingkey` attribute of your git config.
Using the `sec` output from above, run `git config --global user.signingkey [key ID]`
For example: `git config --global user.signingkey 3D0EA6XXXXXXXXED`


#### Signing Commits

Now that's everything's all setup, you can now commit signed and verified code. Just append the `-S` flag to your git commits. For example: `git commit -S -m "Broke everything."`. If you ever forget to sign your previous commit, just run `git commit -S --amend`


You can also set your git config to always sign commits by default, with: `git config --global commit.gpgsign true`

Note, if you get errors you may need to specify your git config to use gpg2 rather than gpg, run `git config --global gpg.program gpg2`


## Further Links / Documentation

- **Git Platforms**
	- [Git Signing Docs](https://git-scm.com/book/en/v2/Git-Tools-Signing-Your-Work)
	- [GitHub Signing Docs](https://docs.github.com/en/authentication/managing-commit-signature-verification/signing-commits)
	- [Gitea Signing Docs](https://docs.gitea.io/en-us/signing/)
	- [GitLab Signing Docs](https://docs.gitlab.com/ee/user/project/repository/gpg_signed_commits/)
	- [BitBucket Signing Docs](https://confluence.atlassian.com/bitbucketserver/using-gpg-keys-913477014.html)
- **OS-Specific Guides**
	- [Setting up GPG on Windows](https://gist.github.com/BoGnY/f9b1be6393234537c3e247f33e74094a)
	- [Setting up GPG on MacOS](https://gist.github.com/troyfontaine/18c9146295168ee9ca2b30c00bd1b41e)
	- [Setting up GPG on Linux](https://gist.github.com/ankurk91/c4f0e23d76ef868b139f3c28bde057fc)
- **Alternate Security Options**
	- [Using Yubikey to Sign Commits](https://github.com/YubicoLabs/sign-git-commits-yubikey)
	- [Using Sub-Keys](https://www.void.gr/kargig/blog/2013/12/02/creating-a-new-gpg-key-with-subkeys/)