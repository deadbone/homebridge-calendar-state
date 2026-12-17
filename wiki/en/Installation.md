# Installation

# Compatibility

- Check `engines` in [`package.json`](https://github.com/deadbone/homebridge-calendar-state/blob/main/package.json) for supported Homebridge and Node.js releases. Use a Node.js release supported by your Homebridge installation.
- Plugin type: dynamic platform
- Module format: CommonJS


After npm publication:

```sh
npm install -g homebridge-calendar-state@latest
```

Then add the `CalendarState` platform in Homebridge UI or `config.json`.

## Local Development Install

```sh
npm install
npm run build
npm link
homebridge -D -U ~/.homebridge-dev
```

Use a separate Homebridge user directory for development to avoid disturbing a production bridge.
