# ScamCheck BD

Paste a suspicious Bangla, English or Banglish message, and see its warning signs circled and explained.

**Live page:** https://uumoo.github.io/scamcheck-bd/

![A message with its warning signs circled in red](app.png)

> **It never says a message is safe.** "No known warning signs found" only means that these rules did not match. If a message asks for money, a code or personal details, check it yourself first.

## What it looks for

Asking for a PIN or OTP, taking control of your phone, prizes, fees before you get anything, "sent by mistake" stories, someone posing as family, easy jobs, sure profits, threats, easy loans, fake stipends, moving to another app, rushing you, unknown links and copied web addresses.

It also knows that a real code message ("Never share your OTP") is not the same as someone asking for your code.

## Privacy

Everything runs in your browser. The page is blocked from sending data out, and it does not save your message.

## How it works

`signs.js` holds a list of signs. Each has word patterns, a weight from 1 to 3 and a plain explanation in both languages. The weights are added up:

| Total | Result |
|---|---|
| 0 | No known warning signs found |
| 1 or 2 | Be careful |
| 3 or more | Clear signs of a scam |

There is no AI model, so every result can be explained.

## How well does it work?

The test uses 46 made-up messages in the style people receive: 26 scams and 20 ordinary ones.

| Messages | Scams found | Ordinary messages wrongly flagged |
|---|---|---|
| First set, used while writing the rules | 14 of 14 | 0 of 10 |
| Second set, new to the rules | 10 of 12 | 0 of 10 |

The two it missed were a fake investment and a friendly "wrong number" message. A rule for investments was added afterwards, so it now finds 11 of 12.

Run `node messages.js` to see the test yourself.

## Limits

- **The test messages are made up, and there are few of them.** Real scams vary more, so expect it to miss some.
- It reads words only. It cannot check who sent a message or open a link.
- A friendly chat that turns into a scam later will not be caught.
- Scammers change their wording, so the rules need updating.

## Run it

Open `index.html` in a browser. There is nothing to install. To run the tests, use `node --test`.

## Where the advice comes from

- bKash tells customers to use its helpline, 16247, to check a message or report fraud: [bKash security tips](https://www.bkash.com/en/page/security-tips) and [avoiding fraud](https://www.bkash.com/en/help/avoid-fraud).
- bKash calls from 16247 and Nagad from 16167: [The Daily Star safety guide](https://tds-images.thedailystar.net/supplements/cashless-exchange/news/your-safety-guide-4064936).
- The CID Cyber Police Centre number: [The Daily Star](https://www.thedailystar.net/tech-startup/news/nationwide-crackdown-begins-online-gambling-and-betting-3904846).

This project is not connected to bKash, Nagad or the police.

## Licence

The code is MIT. The Hind Siliguri font has its own licence, the SIL Open Font License, in `FONT-LICENSE.txt`. Built by [Uma Datta](https://github.com/uumoo).
