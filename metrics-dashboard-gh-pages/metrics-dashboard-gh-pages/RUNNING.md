# Run and deploy Startup Metrics Dashboard

1. From the project folder, run `python -m http.server 8000 --directory hosted` and open `http://localhost:8000`.
2. Click Acquisition, enter 72, save, and reload. The edited value should remain 72.
3. Deploy the contents of the hosted folder as a dedicated Vercel project with the CLI. Run ercel --prod from the hosted directory.
4. Open the HTTPS production URL and repeat the same check before sharing the link.

[Current production demo](https://portfolio-startup-metrics-dashboard.vercel.app/)
