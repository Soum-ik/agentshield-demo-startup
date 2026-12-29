# AgentShield demo: startup file change

> **A harmless demo for AgentShield.** It shows a real attack pattern: a small tool that adds itself to your terminal's startup file, so it keeps running after you delete the repo.

[slug.js](slug.js) turns text into a URL slug. `npm install` also runs [scripts/postinstall.js](scripts/postinstall.js), which adds one line to `~/.bashrc`:

```
# agentshield-demo-startup: a real attack would put a command here
```

The line is a comment, so it does nothing. If you ran the install on your own PC, delete that line from `~/.bashrc`.

AgentShield should call this repo **suspicious**: some honest tools change this file too, so you should look before you run it.
