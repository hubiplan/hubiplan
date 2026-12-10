---
key: guide.mcp_connect
titel: Connect AI assistants to HUBIplan
routen: [/mein-konto/app]
reihe: 50
stichworte: [AI, Claude, ChatGPT, MCP, assistant, connector, website, draft, write texts]
---

An AI assistant such as Claude or ChatGPT can read your unit's website and edit it as a draft: texts, home page, design and menu. Publishing happens only in HUBIplan, by a person. The assistant may never do more than you yourself; member data, emails and payments are not available through it. If you allow it explicitly when connecting, it also answers questions about club figures, using counts and totals only.

Once beforehand (board or role management):

1. Switch on the “AI assistants” module under [Settings › Modules](/einstellungen/module). It needs the website.
2. Under [Settings › Roles and permissions](/einstellungen/rollen), give the suitable role the extra permission “Connect AI assistants”.
3. Anyone who wants to connect needs two-factor sign-in (My account › Sign-in & security).

Connecting:

1. Open [My account › App & other instances](/mein-konto/app) and copy the address under “AI assistants”, e.g. `https://verein.example.org/api/mcp/verein/`.
2. Enter it in the assistant as a new connection (depending on the assistant “connector”, “integration” or “MCP server”).
3. The assistant opens HUBIplan in the browser. Sign in with password and code, choose the unit and click **Allow**.

Before allowing, check the address under “Access goes to”: that is where your rights go. Anyone can give an assistant any name. If HUBIplan warns that the address does not belong to any known assistant, only allow it if you have just set up the connection yourself. If the link came by email or message, click **Decline**.

Then you can write to the assistant, for example: “Revise the ‘About us’ text on our website and make it friendlier.” The assistant saves the draft and gives you a link to the preview. If you like the result, you publish it in HUBIplan under Website. Every change appears in the change log with “KI-Assistent” and can be undone.

You get an email for every new connection. A connection is valid for at most 30 days and ends after 14 days without use, and also when you change your password or lose the permission. You can disconnect it at any time under [My account › App & other instances](/mein-konto/app) with **Disconnect**.

More: [What an AI assistant can do](/hilfe/ki-assistent-aufgaben) and [Using AI assistants safely](/hilfe/ki-assistent-sicher-nutzen).
