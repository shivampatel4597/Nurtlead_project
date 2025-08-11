module.exports = {
  apps: [
    {
      name: "backend-crm",
      script: "./server.js", // or adjust path if needed
      watch: false, // optional: set to true in dev if you want auto-reload
      env: {
        NODE_ENV: "development", // default env
      },
      env_production: {
        NODE_ENV: "production",
        NODE_OPTIONS: "--dns-result-order=ipv4first"
      },
    },
  ],
};
