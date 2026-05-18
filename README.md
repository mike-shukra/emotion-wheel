# Emotion Wheel

Interactive bilingual emotion wheel designed for emotional awareness, self-reflection, communication, and language learning.

Supports:

* 🇬🇧 English
* 🇻🇳 Vietnamese

---

![Emotion Wheel](Images/image.png)

---

## Features

* Interactive rotating emotion wheel
* Fixed focus sector for easier emotion selection
* Mobile-first vertical layout
* Smooth zoom and rotation
* Emotion sharing support
* Native mobile share integration
* Bilingual emotional vocabulary
* Lightweight pure HTML5 Canvas implementation
* No frameworks or dependencies

---

## Live Demo

🌐 [Emotion Wheel Live Demo](https://mike-shukra.github.io/emotion-wheel/?utm_source=chatgpt.com)

---

## Mobile Experience

On vertical mobile screens:

* the wheel automatically shifts left,
* only the active half remains visible,
* focused emotions stay centered for easier interaction.

Designed specifically for one-handed mobile use.

---

## Project Structure

```text
emotion-wheel/
│
├── index.html
├── style.css
├── script.js
├── data.json
│
├── favicon.png
│
└── Images/
    └── image.png
```

---

## Share Function

The application can share:

* selected emotion,
* bilingual label,
* direct link to the application,
* preview image for social platforms.

Supported on:

* Android
* iPhone
* Desktop browsers (clipboard fallback)

---

## Technologies

* HTML5 Canvas
* Vanilla JavaScript
* CSS3
* JSON-based localization

No build tools required.

---

## Localization

Current languages:

* English
* Vietnamese

The architecture allows easy expansion through `data.json`.

Example:

```json
{
  "en": "Happy",
  "vi": "Vui vẻ"
}
```

---

## Why This Project Exists

Many emotion wheels are:

* static,
* difficult to use on mobile,
* overloaded visually,
* or limited to one language.

This project focuses on:

* fast interaction,
* emotional clarity,
* accessibility,
* and mobile usability.

---

## Future Ideas

* Additional languages
* Emotion search
* Emotion history
* Sound feedback
* Animated transitions
* Export selected emotions as images
* PWA support
* Guided emotional reflection mode

---

## License

MIT License

---

## Author

Created by [Mikhail Shkuro](https://github.com/mike-shukra)
