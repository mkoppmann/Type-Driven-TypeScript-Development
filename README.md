# Type-Driven TypeScript Development

## Preparations

You will need a working JavaScript environment.
For this tutorial, we will use Node.js in version 24.
Please follow the [installation instructions](https://nodejs.org/en/download) for your operating system.
You can use alternatives like Deno or Bun if you want.
Slightly older or newer versions of Node.js should also work.

You can then use a dependency manager like npm, yarn, or pnpm to download TypeScript into your project.
The `package.json` file in this repository already specifies the necesseary dependencies.
We will use npm in this tutorial.

```shell
npm install
```

To run the TypeScript compiler run:

```shell
npx tsc
```

## Working with the Examples

During this tutorial, we will primarily use Visual Studio Code as an editor for ease of use.
If you prefer, you can also use your terminal to run the example files directly and to typecheck them.
Several npm scripts are provided for convenience.

For example, you can typecheck each chapter with the TypeScript compiler by calling commands like:

```shell
npm run typecheck:0-introduction
npm run typecheck:1-no-implicit-any
```

You can execute individual files by running:

```shell
npx tsx examples/1-no-implicit-any/1-correct.ts
```

Not all example files have outputs.

For most examples, we will start with an unsafe version of some piece of code and gradually improve it to turn it into a secure one.
