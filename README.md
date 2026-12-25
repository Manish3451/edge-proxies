# Edge proxies for mandalmanish.com

Each folder is a tiny Cloudflare Worker. It passes every request (WebSockets too) to an app on Modal, so the app lives on a mandalmanish.com subdomain.

| Folder | Subdomain | Upstream (Modal) |
|---|---|---|
| earshot-app | app.mandalmanish.com | manishmandal192--earshot.us-east.modal.run |
| continuity | continuity.mandalmanish.com | manishmandal192--continuity.us-east.modal.run |
| relay | relay.mandalmanish.com | manishmandal192--relay.us-east.modal.run |
| folio | folio.mandalmanish.com | manishmandal192--folio.us-east.modal.run |

Deploy one: `cd relay && npx wrangler@4 deploy`
