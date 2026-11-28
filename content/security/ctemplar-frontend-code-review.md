---
title: CTemplar Front End Code Review
date: 2021-01-09T15:45:49Z
status: unlisted
legacy:
  tokens: ['gf0DtzClTK']
lineBreaks: true
---

## Index

- JavaScript
	- Insufficient Null checks
	- Avoid the explicit use of `any`
	- Set baseURL for Better Imports
	- Rouge Debug Statements
	- Avoid Hard-Coded Copy
	- Make use of Constants
	- Additional JavaScript Tips
- CSS
	- Severe Over-Usage of `!important` in CSS
	- Don't Use Inline Styles
	- Bad Class Names
	- Avoid Overusing Position Absolute
	- Don't Mix Units
	- Additional CSS Tips
- Code Quality
	- Lint Errors
	- Missing and Failing Unit Tests
	- CI Should be Terminated if Issues are Detected
	- Remove Code that is not being Used
	- Refactor to Remove Duplicated Code
	- Prefer shorter, mode reusable files
	- Limit Line Length
- General
	- Optimization
	- Accessibility
	- Feature Names
	- Documentation


---

## JavaScript

---

### Insufficient Null checks

In some places, else if statments are either not correctly using null check, or are in the wrong order. In [`compose-mail.component.ts`](https://github.com/CTemplar/webclient/blob/master/src/app/mail/mail-sidebar/compose-mail/compose-mail.component.ts#L1310), for example- `else if (this.selectedMailbox.signature) {...}` (line 1304) comes before `else if (this.selectedMailbox) {...}` (line 1310), so the null check on the `selectedMailbox` property is effectively happening *before* you are using it. Null checks are really important.

In [`mail.redusers.ts`](https://github.com/CTemplar/webclient/blob/master/src/app/store/reducers/mail.reducers.ts#L776), the `<any>new Date(previous_updated)`  takes a parameter that is defined as: `const previous_updated = previous.updated || null`, meaning that `null` could be passed to `Date()` which would not be valid (it expected either/ only a `number` or `string` value).

Another example, in [`compose-mail.component.ts`](https://github.com/CTemplar/webclient/blob/master/src/app/mail/mail-sidebar/compose-mail/compose-mail.component.ts#L108) where the null check happens after the variable is already used - line 108 contains `if (value) {...}`, but above on line 103 you've used `if (value.url) {...}`.

Sometimes the opposite happens, and null checks are totally unnecessary, for example in [`compose-mail.component.ts`](https://github.com/CTemplar/webclient/blob/master/src/app/mail/mail-sidebar/compose-mail/compose-mail.component.ts#L1311), `if (this.selectedMailbox.signature) {...}` will always return `false`, because this condition has already been checked above. Same happens with `this.mailData.content` on line 876 - you've already checked this condition 2 lines up, and `if (this.quill && ...` on line [1310](https://github.com/CTemplar/webclient/blob/master/src/app/mail/mail-sidebar/compose-mail/compose-mail.component.ts#L1310) is already checked on line [1293](https://github.com/CTemplar/webclient/blob/master/src/app/mail/mail-sidebar/compose-mail/compose-mail.component.ts#L1293). This is unnecessary, and it just over-complicates things, try doing a dry run through the code in your head first, to ensure what you're writing makes sense.

---

### Avoid the explicit use of `any`
You should remove instances of `any`, and replace them with either TypeScripts types (e.g. `number`, `string`, `boolean`, `object` and `symbol`) or build interfaces for your own custom types. Enabling  [`noImplicitAny`](https://www.typescriptlang.org/docs/handbook/2/basic-types.html#noimplicitany) in your `tsconfig.json` will help you stay on top of this. There are currently 515 instances of `any`, and almost all of them are unnecessary - going forward this should be addressed.
The primary purpose of using TypeScript is it's static type checking, classes and interfaces. Using a strongly typed wrapper like this brings so many advantages in terms of security, readability, optimization and most importantly less production errors. However, you don't get any of these benefits if you don't use it properly - if you want the dynamically typed flexibility that JavaScript has to offer, then you should not be using TypeScript in the first place.

---

### Set baseURL for Better Imports
Using relative paths, like `../../../../../` while importing modules makes the code harder to read, more prone to errors and tricky to refactor, (like [`generic-folder.component.ts`](https://github.com/CTemplar/webclient/blob/master/src/app/mail/mail-list/mail-folder/generic-folder/generic-folder.component.ts#L29) and [`user-account-init-dialog.component.scss`](https://github.com/CTemplar/webclient/blob/master/src/app/users/dialogs/user-account-init-dialog/user-account-init-dialog.component.scss#L1)). You can easily fix this by setting adding `"baseUrl": "."` in `compilerOptions` in your [`tsconfig.json`](https://github.com/CTemplar/webclient/blob/master/tsconfig.json). You can also use the `paths` option to add aliases for commonly used directories (e.g. `@components`, `@assets`) - see the [Module Resolution](https://www.staging-typescript.org/tsconfig#Module_Resolution_Options_6174) docs for more info.

---

### Rouge Debug Statements
Disable console output for the production build, and ideally don't merge **any** code that still contains console/ debug statements. There's quite a few occurrences of this, including one where the [users password is logged, in plain text to the console](https://i.ibb.co/Bn79RSV/Ctemplar-password-issue.gif) (called from [`compose-mail.component.ts`](https://github.com/CTemplar/webclient/blob/64325287ba0e75b533d49a2605cb95dddfe4ad93/src/app/mail/mail-sidebar/compose-mail/compose-mail.component.ts#L633)). Adding the [`no-console`](https://eslint.org/docs/rules/no-console) rule to your ESLint config will help you spot these issues

---

### Make use of Constants

For strings that may need to be updated in the future, or are used multiple times throughout the app, they should be separated from the code.

One example is the regex in [`users-create-account.component.ts`](https://github.com/CTemplar/webclient/blob/master/src/app/users/users-create-account/users-create-account.component.ts#L94), which is reused several times throughout the app, so should be defined in a module, so that it can be updated in once place

In terms of copy (user-facing text), it's great that localisation has been implemented (using i18n), but there are still hundreds of hard-coded, non-translatable strings throughout the code base. It's best practice to separate code from copy, and it will also make translation to other languages easier in the future. I recommend enabling `no-string-literal` in your `tsconfig.json` to prevent this from happening

---

### Additional JavaScript Tips
In [`compose-mail.component.ts`](https://github.com/CTemplar/webclient/blob/master/src/app/mail/mail-sidebar/compose-mail/compose-mail.component.ts#L677), this line checks that `this.content` is defined (`true`), yet does not use that result for the assignment, so if `this.content = undefined`, it will still be assigned. Within the same block, depending on which is populated, either `this.content` of just `content` is used - try to choose clearer variable names, as this approach makes debugging quite tricky.

A similar thing happens in [`mail.reducers.ts`](https://github.com/CTemplar/webclient/blob/master/src/app/store/reducers/mail.reducers.ts#L906), where `mail.children_folder_info` is checked to be true, then re-checked 4 times in the subsequent lines within that block- it's not necessary.

Try to avoid usage of deprecated functions, as they may disappear in the near future and break parts of the app. For example, `Observable.create(...)` in [`compose-mail.effects.ts`](https://github.com/CTemplar/webclient/blob/master/src/app/store/effects/compose-mail.effects.ts#L65) is [deprecated](https://github.com/ReactiveX/rxjs/pull/4080), you should be able to replace this `new Observable((observer: Observer)`.

No value is being returned in your map function, you should therefore replace `.map(...)` with `.forEach(...)`, in [`mail.reducers.ts`](https://github.com/CTemplar/webclient/blob/master/src/app/store/reducers/mail.reducers.ts#L784) and [`mail-detail.component.ts`](https://github.com/CTemplar/webclient/blob/master/src/app/mail/mail-detail/mail-detail.component.ts#L549).

You can just use `!==` instead of negating the result of a comparison with `===`, for example `!(child.id === action.payload.id)` in [`mail.reducers.ts`](https://github.com/CTemplar/webclient/blob/master/src/app/store/reducers/mail.reducers.ts#L616)

Many of the files contain little syntax errors, even if it appears to work on your setup it's really important that only valid code is committed to the repo. For example,  [`browser-compatibility.js`](https://github.com/CTemplar/webclient/blob/master/src/assets/js/browser-compatibility.js) on line 12 there is a trailing `,` within the alert statement, which prevents it from executing on some browsers (e.g. IE). And in [`reply-secure-message.component.html`](https://github.com/CTemplar/webclient/blob/master/src/app/users/reply-secure-message/reply-secure-message.component.html#L2), ` <div id="secure-message-reply-card d-block" ...>` contains a space within the ID attribute, which again is invalid.

Try to avoid unnecessary use of RegEx backtracking. Backtracking occurs when a regular expression pattern contains optional quantifiers or alternation constructs, and the regex engine returns to a previous saved state to continue its search for a match. Since it requires an exponential amount of time to complete, it can create a performance bottleneck, but may also be vulnerable to a potential denial of service attack. 
There is no need to form a regex in this way for simple string matching (for example, in [`addresses-signature.component.ts`](https://github.com/CTemplar/webclient/blob/master/src/app/mail/mail-settings/addresses-signature/addresses-signature.component.ts#L134)). You should modify them to remove the ambiguity, or first validate strings to ensure they are short enough that the time-complexity does not matter.

In terms of code style, there's a big mix of standards throughout, try and be more consistent, and make full use of linting. For example, most the code (correctly) uses semi colons proceeding each line, yet some blocks do not (e.g. in [`mail.reducers.ts`](https://github.com/CTemplar/webclient/blob/master/src/app/store/reducers/mail.reducers.ts#L456)). Pick a standard, stick to it, and make use of ESLint to ensure no mistakes slip through.

The current error handling routines are very limited, you need to properly catch and handle errors to prevent undesired actions from happening. I think you will find these guides very helpful, adapted from the [OWASP Testing Standards](https://owasp.org/www-project-web-security-testing-guide/) - [Secure Error Handling](/code/secure-error-handling) and [Secure Logging](/code/secure-logging-in-javascript)

There is a sample email left in the source, it contains the address `temporalshift@ctemplar.com` (Doctor Who fan?) in [`email.html`](https://github.com/CTemplar/webclient/blob/master/src/assets/static/email.html#L205) - did you mean to commit this?

---

## CSS

---

### Severe Over-Usage of `!important` in CSS
The CSS `!important` directive is used for overriding all cascading styles applied to a certain element, no matter of the sequential order or specificity of the selector. It's generally thought  of as lazy code, and is terrible practice- it causes undesired effects further down the line, makes future development and modifying styles very hard, and usually very quickly leads to more overrides.

If the 'cascading' properties of CSS are used correctly, then there should never be any reason to use !important. There are currently 450 occurrences of `!important`, and almost none of them are necessary. 

---

### Don't Use Inline Styles

There are hundreds of occurrences of inline styles (applying the `style=""` attribute to HTML elements). This is really bad practice, it hinders readability, reusability, consistency and efficiency. 

Any styles applied this way cannot be updated globally. For example if an elements color is set with the style tag, and then you decide to modify the color pallet slightly or add the option for a dark theme, then this will need to be updated in hundreds of places, rather than one variable- increasing the likelihood that something will be missed e.g. in [`users-sign-in.component.html`](https://github.com/CTemplar/webclient/blob/master/src/app/users/users-sign-in/users-sign-in.component.html)

Angular provides some advanced styling capabilities, which are used no where within the web client application- this would provide good alternative to the current approach. Using ng lint, you can force the build to fail if any inline styles are found.

---

### Additional CSS Tips

In [`noscript-styles.css`](https://github.com/CTemplar/webclient/blob/master/src/assets/css/noscript-styles.css#L11), you can replace `padding-top: 1.5rem; padding-bottom: 1.5rem; padding-right: 1.875rem; padding-left: 1.875rem;` with just `padding: 1.5rem 1.875rem;` - much neater :)

Very convoluted method of hiding text used in [`_text-hide.scss`](https://github.com/CTemplar/webclient/blob/master/src/styles/vendors/bootstrap/mixins/_text-hide.scss), you can just replace all this with just `visibility: none;` :)

Don't use Angular elements as CSS selectors, for example [this is invalid](https://github.com/CTemplar/webclient/blob/master/src/assets/css/dark-mode.css#L48) - use CSS classes instead.

CSS selectors should always be used in ascending order, as so as to not inadvertently override themselves. For example, `.mail-compose-field button {}` and `div.mailbox-actionbar div.mail-nav-control button {}` are both in the wrong order in [`dark-mode.css`](https://github.com/CTemplar/webclient/blob/master/src/assets/css/dark-mode.css), same happens with `.dropdown` in [`mail-header.component.ts`](https://github.com/CTemplar/webclient/blob/master/src/app/mail/mail-header/mail-header.component.ts) and many of the elements in [`_single-post.scss`](https://github.com/CTemplar/webclient/blob/master/src/styles/modules/cards/_single-post.scss)

Consider making use of the new [CSS grid layout](https://css-tricks.com/snippets/css/complete-guide-grid/). You'll find this much quicker and easier than using things like `.col-3`, `.row-xs-sm` everywhere.

In CSS3 `:before` was replaced with `::before`. Most occurrences are correct, but some files, like [`_icomoon.scss`](https://github.com/CTemplar/webclient/blob/master/src/styles/vendors/icomoon/_icomoon.scss#L32) still use the old CSS2 syntax- this is a vendor file, but should still be updated.

Avoid usage of the `::ng-deep` modifier (e.g. in [`generic-folder.component.scss`](https://github.com/CTemplar/webclient/blob/master/src/app/mail/mail-list/mail-folder/generic-folder/generic-folder.component.scss#L36)). It's bad practice, and also it will soon be depricated. [This article](https://dev.to/jwp/angular-10-ng-deep-and-host-pseudo-classes-1kbg) explains some better solutions.

You should probably delete [`mail-autoresponder.component.scss`](https://github.com/CTemplar/webclient/blob/master/src/app/mail/mail-settings/mail-autoresponder/mail-autoresponder.component.scss), [`app.component.scss`](https://github.com/CTemplar/webclient/blob/master/src/app/app.component.scss), [`countdown-timer.component.scss`](https://github.com/CTemplar/webclient/blob/master/src/app/shared/components/countdown-timer/countdown-timer.component.scss), [`loading.component.scss`](https://github.com/CTemplar/webclient/blob/master/src/app/shared/loading/loading.component.scss), [`spinner.component.scss`](https://github.com/CTemplar/webclient/blob/master/src/app/shared/spinner/components/spinner.component.scss), [`mail-forwarding.component.scss`](https://github.com/CTemplar/webclient/blob/master/src/app/mail/mail-settings/mail-forwarding/mail-forwarding.component.scss) , [`payment-options.component.scss`](https://github.com/CTemplar/webclient/blob/master/src/app/pages/pages-donate/payment-options/payment-options.component.scss) and [`_footer.scss`](https://github.com/CTemplar/webclient/blob/master/src/styles/layouts/_footer.scss) since all these file are empty (and don't forget to remove the references to them also!).

Try to avoid mixing units. There is a big mix of `px`, `em`, `rem` and `%`. Using `rem` everywhere will make managing layouts a lot easier and more consistent- the only place that `px` should be needed is when defining media queries. Consider having global variables for common sizes, to help keep things uniform. Prefer `rem` over `em`, since it is only relevant to the document root (rather than the font-size of its direct or nearest parent), so you are less likely to get font-size glitches within nested components.

There are quite a few instances of setting `z-index` to insanely high values, like 9999 or 10000 (e.g. [`components.styles.scss`](https://github.com/CTemplar/webclient/blob/master/src/styles/components.styles.scss#L200)). Consider having a global variables for z-index, ranging from 0 - 4 - that should be all you need.

Don't over-use `position: absolute;` - there are over a 100 instances of this, sometimes it's necessary but a lot of the times it's used it really isn't. It will cause elements to not behave as expected later down the line. 

Generally, the CSS class names are not too bad- most of them correctly describe the element and NOT the style. Try to avoid class names that specify any kind of value, like `.rounded-right` and `.border-right-0`.

Avoid the use of plain CSS if the rest of your app uses .scss, as it prevents you from using mixins, variables and other features, for example, [`dark-mode.css`](https://github.com/CTemplar/webclient/blob/master/src/assets/css/dark-mode.css)

Finally, try to structure your stylesheets in a more orderly and logical fashion, and reuse components wherever possible. A much better approach would be to have components broken down into their smallest form, and then build views out of just these components. After doing so, you shouldn't ever need more than a few lines of CSS for each view file. For example, [`mail.component.scss`](https://github.com/CTemplar/webclient/blob/master/src/app/mail/mail.component.scss) is 1,500 lines long, and that is just crazy!

---

## Code Quality & Security

---

### Lint Errors
Linting is really important to keep code consistent and readable, which in turn makes it easier to spot logic mistakes and potential security issues. Currently, there are 3379 problems (1480 errors, 1899 warnings), and since 315 of them can be auto-fixed, it implies that the developers have totally failed to run this task. Ideally, code should pass all lint checks before it is able to be merged, and linting should be part of your CI process.

---

### Missing and Failing Unit Tests
There is no test script in [`package.json`](https://github.com/CTemplar/webclient/blob/master/package.json). Running Angular's `ng test` shows that a lot of the tests in the `*.spec` files are failing. There are missing exports, typos, re-declared modules and undefined variables all over the place. Many components do not have a corresponding unit tests, and overall application test coverage is very low. None of CTemplar's Redux [services](https://github.com/CTemplar/webclient/tree/master/src/app/store/services) have unit tests, yet this is one of the most important areas to test thoroughly ([Learn more](https://angular.io/guide/testing-services))

You should aim to get coverage up (something like [Coverals](https://coveralls.io/) may help you monitor this), and then integrate the running of all tests into your CI pipeline, and use [git hooks](https://github.com/pre-commit/pre-commit-hooks) to ensure that no code can ever be merged unless all tests pass, and coverage is acceptable. This will reduce the chance of a new feature breaking something else somewhere within the system, and ultimately result in a more stable application for the end user. Going forward, trying to follow a more [test-driven](https://medium.com/@johncol/test-driven-development-and-angular-9110d62ce7ec) or behavior driven approach might be helpful for you

---

### CI Should be Terminated if Issues are Detected
Following on from above, the CI process should **not** finish successfully or allow for merging/ deployment, when tests fail, lint errors exits, security requirements not met or coverage is too low. This will prevent poor quality code making it into the master branch/ being released

---

### Avoid Hard-Coded Copy
Although localisation has been implemented into the CTemplar app, there are still hundreds of hard-coded, non-translatable strings throughout the code base. It's best practice to separate code from copy, and it will also make translation to other languages easier in the future. I recommend enabling `no-string-literal` in your `tsconfig.json` to disallow any user-facing strings which don't use i18n from slipping into the code base

---

### Remove Code that is not being Used

Throughout the codebase, there are hundreds of instances of files that are not being used anywhere, lines of code not needed, imports not being used, and commented out code blocks. If the developers think they might possibly need a certain code block again in the future, they will always still be able to find it using [`git-diff`](https://git-scm.com/docs/git-diff)

There's a fair amount of commented-out code that has made it's way into master, especially within the CSS files (for example [_modal.scss](https://github.com/CTemplar/webclient/blob/master/src/styles/modules/bootstrap-overrides/_modal.scss#L91)). It makes files harder to read, and also appears sloppy. 

Lines of code that are not needed shouldn't be committed, for example in [`users-sign-in.component.ts`](https://github.com/CTemplar/webclient/blob/master/src/app/users/users-sign-in/users-sign-in.component.ts#L132) there is an empty brace `if (authState.errorMessage){}`.

Same applies to unused variables, there's just no point in them. For example, `private modalService: NgbModal` in [`addresses-signature.component.ts`](https://github.com/CTemplar/webclient/blob/master/src/app/mail/mail-settings/addresses-signature/addresses-signature.component.ts#L71), `seconds -= hrs * 3600;` in [`remaining-time.pipe.ts`](https://github.com/CTemplar/webclient/blob/master/src/app/shared/pipes/remaining-time.pipe.ts#L43) and `const notify =` in [`push-notification.service.ts`](https://github.com/CTemplar/webclient/blob/master/src/app/shared/services/push-notification.service.ts#L73) are never referenced.

---

### Refactor to Remove Duplicated Code
The lack of modularity has resulted in a lot of code being written multiple times, instead of referenced.

For example, in [`compose-mail.reducers.ts`](https://github.com/CTemplar/webclient/blob/master/src/app/store/reducers/compose-mail.reducers.ts#L154) (line 155-167) the following block is repeated almost exactly multiple times in the same file (see lines 209-214, 287-291, 172-184, 253-258 and 197-202). The same happens hundreds of times across most of the TypeScript files

And in this components corresponding HTML file - [`compose-mail.component.html`](https://github.com/CTemplar/webclient/blob/master/src/app/mail/mail-sidebar/compose-mail/compose-mail.component.html) more elements are duplicated, for example the To filed, CC field, Bcc field etc are each written out as full (using `<tag-input>` elements from [ngx-chips](https://www.npmjs.com/package/ngx-chips)). This is just an example, but there are hundreds of cases like this throughout the application, where components should be used, rather than the traditional approach of writing long HTML files.

---

### Prefer shorter, mode reusable files
Many files are very long ([compose-mail.component.ts](https://github.com/CTemplar/webclient/blob/master/src/app/mail/mail-sidebar/compose-mail/compose-mail.component.ts) for example, is 1,700 lines). This hinders readability, and increases the chance that mistakes will slip past a code review. But more importantly, it makes reusing components virtually impossible, instead break components down to their simplest form, with one simple component per file. No file should ever need to be more than a couple hundred lines, you could implement a check into your TSLint process, using the [`max-lines`](https://eslint.org/docs/rules/max-lines) rule to limit files to 300 lines.

---

### Limit Line Length
Many lines of code are very very long (for example, line 585 of [mail-detail.component.html](https://github.com/CTemplar/webclient/blob/64325287ba0e75b533d49a2605cb95dddfe4ad93/src/app/mail/mail-detail/mail-detail.component.html#L585) is 645 characters!). Shorter lines improve readability, it also allows for the use of a side-by-side/ diff view, which is usually desirable for code reviews. Keep the amount of logical complexity down to a per-line maximum, and consider adding the [`max-len`](https://eslint.org/docs/rules/max-len) rule into your ESlint to limit lines to around 80 characters, and enforcing this before code is committed

---

### Lack of Optimization

I've not yet looked much into performance (other than the crypto side of thigs), but this is going to be something that needs working on in the future, as currently trying to use the app under normal use case is painfully slow. Lighthouse also shows some very unimpressive benchmarks - First Contentful Paint: 7.1s, Time to Interactive: 10.4s, Speed Index: 14.3s. And running a banchmark test show this [snapshot](https://i.ibb.co/PhNYX7j/ctemplar-performance001.png) with the following [call tree](https://i.ibb.co/DY9MyzV/ctemplar-performance002.png), and a fair amount of [idle time](https://i.ibb.co/T0V4rRW/ctemplar-performance003.png), see also the [network tab](https://i.ibb.co/0G5pz9b/ctemplar-performance004.png) and [storage memory ussage](https://i.ibb.co/wRQVgMH/ctemplar-performance005-memory.png) (non cached) - you can make use of these browser dev tools to determine which areas need improvement.

Good to see that you are using AOT, potentially try tweaking your configuration to see if you can optimize the build process any further. Specifically in terms of tree shaking to get rid of unused code, as looking at the built files in dist, still contain a lot of dead code.

I found the dev build to be really slow, but this could just be my system (I'm running Arch, 16GB Ram, and an old AMD FX-8350 x8 4GHz CPU)- like I said, this could just be my computer, but if the build times are too slow, then it'll waste development time in the long run, so it's worth spending a bit of time improving this.

---

### Accessibility
Overall this is not too bad, just a couple of small things to fix. For some people (e.g. whose who rely on screen readers, or have other special requirements) a websites that doesn't meet these standards may be totally unavailable to them, so personally I believe this is important in order to avoid unfairly excluding anyone

Firstly, incorrect use of Semantic Elements - throughout the application there is a mix of HTML tags that seem to be used for nothing more than styling, (for example, `<h5 class="text-dark mb-0"><strong>..` in [`reply-secure-message.component.html`](https://github.com/CTemplar/webclient/blob/master/src/app/users/reply-secure-message/reply-secure-message.component.html#L6)). Correct use of semantic elements makes the page much easier for users using screen readers and other accessibility tools.

Also:
- Buttons do not have an accessible name
- Image elements do not have [alt] attributes
- Form elements do not have associated labels
- Links do not have a discernible name
- `[user-scalable="no"]` is used in the `<meta name="viewport">` element and  the `[maximum-scale]` attribute is less than 5, making it hard for people with limited sight to zoom in properly

I recommend implementing [Pa11y](https://pa11y.org/) into your CI process, it's a wonderful tool and it makes monitoring accessibility standards really easy

---

### Code Reviews

I suggest implementing a proper code review system. You probably already have some kind of process in place, but too many issues are slipping through the net.

Before a pull request can be opened, it should first pass all checks: linting, E2E testing, accessibility, automated security, dependency checking, coverage etc (this can, and should be automated).

Next the code should be reviewed by at least one senior developer, and if it is the dev lead submitting the PR then it should be read through by at least 2 other developers (this will be helpful to the junior devs too). This review needs to include quickly reading through the code (looking out for security issues, inefficiencies or opportunities for optimization and spotting general mistakes), next either a dev or QA engineer should pull the code from git and give it a quick run, ensuring that everything works as expected, and the acceptance criteria have been met. Consider performance benchmarking also, to ensure that any added complexity isn't slowing the app down.

Code reviews don't need to take long, you get very quick at reading through code, doing in-head dry runs, and quickly switching branch to test it running. 

Some of the sourcemaps don't seem to be working in the development build either, this makes it a bit harder to pin-point where in the  code an issue results from, while debuggine.

 I would be very happy to help with this, just tag me on GitHub PRs and I'll read things over.

---

### Indescriptive Feature Names
Many PRs are named things like `Dev 2047` ([source](https://github.com/CTemplar/webclient/pull/901/files)). Since there is not a read-only version of your kanban board available to the community, it would be good if feature names could also include the Story title. For example `DEV-2047 - Fix white space issue in mail compose`. If the developers find it hard to remember to do this, you could use an integration like [Commit Check](https://www.commitcheck.com/) which ensures that commit messages and PR titles match a certain RegEx.

---

### Lack of Documentation
Maybe I am looking in the wrong place, but I cannot find any technical documentation anywhere. Good documentation is [really important](https://www.writethedocs.org/guide/writing/beginners-guide-to-docs/#why-write-docs) - it can help developers write good code and it helps non-CTemplar employees contribute to the code base, which would foster a strong community in the future. 

Ideally, every feature within the app should be documented. There should be a guide to getting started, contributing, deployment etc. And code standards in terms of security, accessibility, testing, style/ linting needs to be outlined to help set high standards.
There are lots of tools that make all this really quick and easy, for example [JSDoc](https://github.com/jsdoc/jsdoc) is useful for auto-generating code documentation. [Swagger](https://swagger.io/) is great for outlining each API endpoint. It would be great to have a central place linking up the docs (you could use something like [Docusaurus](https://docusaurus.io/) and depoly to [GH Pages](https://pages.github.com/)). Write-the-Docs have a [really helpful guide](https://www.writethedocs.org/guide/) covering all of this in more detail

---

### Running App without Backend

It is quite hard for members of the community to contribute to CTemplar, because when running the application locally, you get very little functionality without access to some kind of backend. I had to write a stubbing engine in order to get past the login page, but even then much the app I couldn't test, let alone write new features. The code quality and lack of documentation makes things further still, since it's not easy to quickly understand what is going on, without spending considerable time on it.

Unfortunately, due to how the code is structured, it isn't easily possible for someone to use the CTemplar frontend apps with their own, self-hosted IMAP/ STMP based backend or an email API, without considerable work. This might, partly have been done deliberately, to prevent potential users from self-hosting it, which could have an impact on revenue. Is this the case? This could also explain why CTemplar have chosen not to make certain key component, including the backend open source.

---
