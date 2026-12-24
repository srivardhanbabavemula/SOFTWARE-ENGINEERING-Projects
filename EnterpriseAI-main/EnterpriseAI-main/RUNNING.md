# Running this project

## Prerequisites

Python, training inputs and a graphical desktop.

## Local workflow

Review the relative paths in train_chatbot.py, train the intent classifier, then start gui_chatbot.py.

## Hosting

Host inference behind a web adapter if the trained artifacts and input contract are available.

[Verified browser sample](https://portfolio-project-sample-demos.vercel.app/enterpriseai/). To run the same demo locally, run `python -m http.server 8000 --directory hosted` from this project folder and open `http://localhost:8000`.
