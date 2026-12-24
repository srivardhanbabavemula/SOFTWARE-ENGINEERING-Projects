# Startup Metrics Dashboard architecture

~~~text
Browser → Dashboard editor → Browser-only adapter → localStorage → Metric rendering
~~~

The upstream dashboard uses PubNub. The hosted portfolio demo uses browser-local storage and synthetic values. There is no shared channel or credential.

## End-to-end check

Click Acquisition, enter 72, save, and reload. The edited value should remain 72.
