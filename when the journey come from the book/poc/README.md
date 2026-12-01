# 『when the journey come from the book』
> lylera

Stored xss on `/note`:

`<script>alert(1)</script>`

after that login using another account -> go to `/book` (but careful, only 30s tho so it is race condition). That's all! ^^

Reference:

- https://xss-game.appspot.com/
- https://portswigger.net/web-security/cross-site-scripting/stored