# TabMessenger

TabMessenger is a lightweight **browser-based chat application** built with **Angular 17** and **Bootstrap**.  
It simulates a messenger like WhatsApp or Slack, where each **browser tab** acts as a unique user.

---

## Features

- **Multi-tab chat:** Each open browser tab is a different user.
- **User list:** Shows all active users with avatars and random names.
- **Message bubbles:** Responsive chat body with "me" and "other" styling.
- **Link preview:** Detects links in messages and shows title, description, and image (if available).
- **BroadcastChannel API:** Real-time communication between tabs.
- **Fallback via LocalStorage:** Ensures compatibility if BroadcastChannel is not supported.
- **Ephemeral chat:** Messages are lost when a tab closes (can be extended with persistence).
- **Responsive design:** Works on desktop and mobile sizes.

---
## Development server

Run `ng serve` for a dev server. Navigate to `http://localhost:4200/`. The application will automatically reload if you change any of the source files.

## Code scaffolding

Run `ng generate component component-name` to generate a new component. You can also use `ng generate directive|pipe|service|class|guard|interface|enum|module`.

## Build

Run `ng build` to build the project. The build artifacts will be stored in the `dist/` directory.

## Running unit tests

Run `ng test` to execute the unit tests via [Karma](https://karma-runner.github.io).

## Running end-to-end tests

Run `ng e2e` to execute the end-to-end tests via a platform of your choice. To use this command, you need to first add a package that implements end-to-end testing capabilities.

## Further help

To get more help on the Angular CLI use `ng help` or go check out the [Angular CLI Overview and Command Reference](https://angular.io/cli) page.
