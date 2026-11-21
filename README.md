# ThinkTalk English

A responsive, real-time chat experience for English-speaking users.

[![HTML](https://img.shields.io/badge/HTML-5-orange?logo=html5&logoColor=white)](https://developer.mozilla.org/docs/Web/HTML)
[![CSS](https://img.shields.io/badge/CSS-3-blue?logo=css3&logoColor=white)](https://developer.mozilla.org/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES2020-yellow?logo=javascript&logoColor=black)](https://developer.mozilla.org/docs/Web/JavaScript)
[![Firebase](https://img.shields.io/badge/Firebase-Realtime_Database-ffca28?logo=firebase&logoColor=black)](https://firebase.google.com/products/realtime-database)

## Overview

ThinkTalk English is an English-language adaptation of the original [Chat](https://github.com/Microsoft-Edge77/Chat) project. It provides nickname-based chat rooms backed by Firebase Realtime Database and features a responsive, Discord-inspired interface.

## Features

- Real-time messaging
- `general`, `gaming`, and `music` channels
- Nickname validation and browser persistence
- Responsive desktop and mobile layouts
- Accessible controls and semantic HTML
- Modern dark chat interface

## Getting Started

No build step or package installation is required.

1. Clone the repository:

   ```bash
   git clone https://github.com/LoveDevOS2014/ThinkTalk-English.git
   cd ThinkTalk-English
   ```

2. Start a local server:

   ```bash
   python -m http.server 8000
   ```

3. Visit `http://localhost:8000`.

## Firebase Configuration

The Firebase connection settings are stored in `source.js`. To use a separate database:

1. Create a Firebase project.
2. Enable Realtime Database.
3. Replace the configuration in `source.js`.
4. Configure database rules appropriate for your use case.

> [!WARNING]
> This project uses client-side nickname checking and has no authentication system. It is not production-ready for private or sensitive conversations.

## Project Structure

```text
.
├── index.html    # Application markup
├── style.css     # Responsive interface styles
├── source.js     # Firebase and chat behavior
└── README.md     # Project documentation
```

## Contributing

1. Fork the repository.
2. Create a feature branch.
3. Test your changes locally.
4. Open a pull request with a clear description.

## Credits

- **Original project:** [Microsoft-Edge77/Chat](https://github.com/Microsoft-Edge77/Chat)
- **Original curator:** [@Microsoft-Edge77](https://github.com/Microsoft-Edge77)
- **English repository maintenance:** [@LoveDevOS2014](https://github.com/LoveDevOS2014)
- **Coding assistance:** GitHub Copilot

## License

No license file is currently included. Please contact the project owner before redistributing or using this project commercially.
