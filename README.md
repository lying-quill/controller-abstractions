# controller-abstractions
![GitHub Actions Workflow Status](https://img.shields.io/github/actions/workflow/status/lying-quill/controller-abstractions/code_quality.yml)
![GitHub License](https://img.shields.io/github/license/lying-quill/controller-abstractions)
![GitHub package.json version](https://img.shields.io/github/package-json/v/lying-quill/controller-abstractions)

This is a lightweight, framework-agnostic TypeScript library designed to build testable and type-safe (not limited to, but mostly) HTTP controllers. By decoupling business logic from specific frameworks like Express or Koa, it allows developers to create clean, composable middleware chains with strong type inference.

* **Framework Agnostic:** Works with any HTTP framework by providing an abstract layer for controllers and responses.
* **Type-Safe Composition:** Uses a fluent API to chain middleware with full TypeScript support for inputs, context, and dependencies.
* **Pure and Testable:** Controllers are implemented as pure functions, making them easy to unit test without mocking complex request/response objects.
* **Built-in Utilities:** Includes automatic error handling and helpers for managing HTTP status codes, headers, and cookies.

## Installation
This project is published on NPM registry, so to install it, you gotta:
```bash
npm i controller-abstractions
```

## Examples
See the `examples/` directory for complete integration examples with:
- **Express** - `examples/express/`
- **Koa** - `examples/koa/`

These examples show how to adapt the abstract middleware to real HTTP frameworks.

## License
Currently licensed under the [MIT license](https://mit-license.org/).
There's a copy of the [license](LICENSE) available along with the source code.
