---
title: Neat things you can do with the Browser API
date: 2023-03-08T11:54:53Z
status: unlisted
legacy:
  tokens: ['iTehxyGqV1']
lineBreaks: true
---

This weekend I read through the entire MDN browser API documentation, so that you don't have to!
I've picked the top 20 most interesting browser API features, that do cool stuff, natively with JavaScript.




Often we reach for NPM modules, for things we can actually do natively using the browser APIs
- Always check for feature support, and provide either a fallback or graceful error message when an API isn't supported in the users browser
- Many web APIs can only be used in a [Secure Context](https://developer.mozilla.org/en-US/docs/Web/Security/Secure_Contexts) (aka HTTPS site), or localhost to prevent MITM attacks
- Since these are the browser APIs, they will of course only work client-side

---

### Fullscreen API
The [Fullscreen API](https://developer.mozilla.org/en-US/docs/Web/API/Fullscreen_API) let's you make a specific DOM element (and it's descendants) full-screen. It also contains methods of exiting fullscreen mode, or the user can do so with the Esc or F11 key.

```javascript
function toggleFullScreen() {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen();
  } else if (document.exitFullscreen) {
    document.exitFullscreen();
  }
}
```


---

### Clipboard API
With the [Clipboard API](https://developer.mozilla.org/en-US/docs/Web/API/Clipboard_API) you can copy text to the clipboard, and read the contents of the users clipboard.

```javascript
// Copy to clipboard
navigator.clipboard.writeText('Hello World');

// Paste from clipboard
navigator.clipboard.readText()
  .then((clipText) =>
         // Do something with results
            console.log(clipText);
  );
```

This does require a secure origin, but there are [fallback methods available](https://stackoverflow.com/a/71876238/979052).

---

### Payments

The [Payment Request API](https://developer.mozilla.org/en-US/docs/Web/API/Payment_Request_API) facilitates the exchange of payment and contact information, and makes the checkout + payment process easier and more secure. 

[Using the Payment Request API](https://developer.mozilla.org/en-US/docs/Web/API/Payment_Request_API/Using_the_Payment_Request_API) is a case of specifying accepted payment methods and an itinerary of items containing quantities, prices and currency. There's also native support for most payment apps (like Google Pay), and also provides methods for advanced usage like pre-authorization transactions, variable prices, location-based shipping options, handling of contact details, etc. 

To learn more, Trevor-Indrek Lasn wrote a [great article](https://betterprogramming.pub/what-is-the-native-payments-request-api-905c60a996e8) and with code examples.

---

### Geolocation
The [`Navigator.geolocation`](https://developer.mozilla.org/en-US/docs/Web/API/Navigator/geolocation)  method let's you request access to the users current location.

When invoking the [getCurrentPosition()](https://developer.mozilla.org/en-US/docs/Web/API/Geolocation/getCurrentPosition)  It will return a [GeolocationPosition](https://developer.mozilla.org/en-US/docs/Web/API/GeolocationPosition)  which includes latitude, longitude, altitude, compass direction and accuracy. If the user is moving, and you need to track their position, there's also [watchPosition()](https://developer.mozilla.org/en-US/docs/Web/API/Geolocation/watchPosition) which will update whenever they move.

Support
The geolocation API has good browser support, but will only run in secure contexts, and does require the user to grant permission when prompted.

---

### Fetch

You're probably already using this one, but it's pretty critical to modern apps, so worth mentioning anyway.

The [Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API) let's you fetch an external web resource. For example, getting data from an external API, or submitting user data to your backend. It returns a promise, which is fulfilled once the response becomes available.

`fetch` has great browser support, and has plenty of config options to fit any use case. It's also much easier than the older ` XMLHttpRequest` method, or external packages like Axios, SuperAgent or jQuery's `$.ajax()`

Support
fetch is very well supported, but if you're targeting older browsers, [there's a polyfill](https://github.com/github/fetch).



## Experimental Browser APIs

### Speech
The [Web Speech API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API) let's you do speech recognition (speech-to-text) and speech synthesis (text-to-speech) directly from the browser.

---

### Sensors
The [Sensors API](https://developer.mozilla.org/en-US/docs/Web/API/Sensor_APIs) gives you access to physical on-device sensors. For example: Gravity Sensor, Accelerometer, Gyroscope, Magnetometer, Ambient light sensor, Relative and absolute orientation, and much more!


Supports high-precision, and live updates. When you invoke a sensor method, you can configure what data you receive, for example setting the sampling frequency. It's also easily extendable, to support custom sensors. For some code examples, take a look at [intel/generic-sensor-demos](https://github.com/intel/generic-sensor-demos).

Support
These sensors usually work best on mobile devices. You can [mock sensor values](https://dev.to/lissy93/awesome-dev-tool-tips-32oo#mock-location-and-sensors) in the dev tools, or [setup port forwarding](https://developer.chrome.com/docs/devtools/remote-debugging/local-server/) to test on a physical device.
Keep in mind, that even if the users browser supports a given sensor, they may not have that sensor and hence there will be no readings. These APIs only work on secure contexts (HTTPS), and the user must have granted permission when prompted.


---

### Battery
With the [Battery API](https://developer.mozilla.org/en-US/docs/Web/API/Battery_Status_API) let's you check the devices current charge level, and trigger events when the charging status changes.

Use Case
You could use this to disable certain telemetry or battery draining features, when the users device is running low on juice. Or show a popup requiring them to plug into power before starting a firmware transfer or large download. 

Support
https://caniuse.com/battery-status
Requires secure context
Not available in Web Workers
Not currently supported in Firefox or Safari

---

### Eyedropper
The [`EyeDropper`](https://developer.mozilla.org/en-US/docs/Web/API/EyeDropper) enables a user to pick a color code, from anywhere on the screen (even outside of the browser context). This can be really useful for art applications.

```
(new EyeDropper).open().then((result) => {
  console.log('User selected color: ', result.sRGBHex);
});
```

---

### Barcode Recognition
Enable the user to scan and decode linear and two-dimensional barcodes

The [detection API ](https://developer.mozilla.org/en-US/docs/Web/API/Barcode_Detection_API) can be used to recognise barcodes in an image, video frame or HTML element, using the `detect()` method. This returns a promise that you can use to get the decoded value of a barcode.

Lots of [formats are supported](https://developer.mozilla.org/en-US/docs/Web/API/Barcode_Detection_API#supported_barcode_formats), including QR codes, aztec, data matrix and many barcodes. Use `BarcodeDetector.getSupportedFormats()` to view all supported formats. You can also pass specific formats to the detector method, to only recognise certain barcodes.

Support
Requires secure context
Experimental, with very limited support

---

### Bluetooth
With the Bluetooth API that enables you to search, request to connect to nearby devices, as control / read a devices characteristics and listen for state changes.





- ✅ Battery
- ✅ Bluetooth
- ✅ Barcode
- ✅ Eyedropper
- ✅ Geoloacation

- Beacon
- Contacts
- Clipboard
- Credentials
- Compression
- Device Orientation and Motion
- ✅ Fullscreen
- Gamepad
- Sanitize
- History
- Drag 'n Drop
- Camera and Video Capture
- Network Connections

