# Installation

# Compatibilité

- Consultez `engines` dans [`package.json`](https://github.com/deadbone/homebridge-calendar-state/blob/main/package.json) pour connaître les versions de Homebridge et de Node.js prises en charge. Choisissez une version de Node.js compatible avec votre installation Homebridge.
- Type de plugin : plateforme dynamique
- Format de module : CommonJS


Après publication npm :

```sh
npm install -g homebridge-calendar-state@latest
```

Ajoutez ensuite la plateforme `CalendarState` dans Homebridge UI ou `config.json`.

## Développement local

```sh
npm install
npm run build
npm link
homebridge -D -U ~/.homebridge-dev
```
