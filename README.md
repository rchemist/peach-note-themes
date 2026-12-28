# 피치노트 테마

[English below](#peach-note-themes)

메모 앱 [피치노트](https://rchemist.io/peach-note)에서 내려받을 수 있는 테마를 모은 곳입니다. 누구나 테마를 만들어 보낼 수 있습니다.

> 피치노트는 아직 스토어에 공개되기 전입니다. 공개되면 이 줄을 지웁니다.

| 크레용 | 딸기우유 | 공룡 숲 |
| --- | --- | --- |
| ![크레용](themes/crayon/preview.webp) | ![딸기우유](themes/strawberry-milk/preview.webp) | ![공룡 숲](themes/dino-forest/preview.webp) |
| **우주 탐험** | **꽃 편지지** | **다꾸** |
| ![우주 탐험](themes/space/preview.webp) | ![꽃 편지지](themes/flower-letter/preview.webp) | ![다꾸](themes/diary/preview.webp) |

글꼴은 그대로 두는 단순한 테마도 있습니다: 라벤더, 노을, 터미널, 그리고 원고지 무늬를 까는 원고지.

## 테마 쓰기

앱의 **설정 › 모양 › 테마**를 열면 목록이 나옵니다. **받기**를 누르면 앱 모양이 바로 바뀝니다. 이곳에서 파일을 내려받을 필요는 없습니다.

## 테마 만들기

색과 글꼴만 바꾸는 테마는 메모장 같은 텍스트 편집기만 있으면 만들 수 있습니다. 직접 그린 그림을 넣을 수도 있습니다. 만드는 법과 보내는 법은 [MAKING.md](MAKING.md)에 있습니다.

보내 주신 테마는 먼저 자동으로 검사하고, 그다음 담당자가 그림과 문구를 직접 확인합니다. 통과한 테마는 다음번 목록 업데이트 때 앱에 추가됩니다.

## 신고

내 그림이나 상표가 허락 없이 쓰였다면 [이슈 게시판](../../issues)에 글을 남겨 주세요. GitHub 계정이 필요합니다. 확인하는 동안 그 테마를 앱의 목록에서 내립니다.

## 라이선스

- `themes/`의 테마와 그림: [CC BY 4.0](themes/LICENSE). 누구나 쓰고 고칠 수 있습니다. 만든 사람(각 테마의 `author`에 적힌 이름)은 밝혀야 합니다.
- 그 밖의 파일: [MIT](LICENSE).
- 글꼴은 이곳에 없습니다. 앱이 Google Fonts에서 받으며, 글꼴마다 라이선스가 따로 있습니다.

---

# Peach Note themes

The themes that can be downloaded in the notes app [Peach Note](https://rchemist.io/peach-note/en). Anyone can make one and send it.

> Peach Note is not in the stores yet. This line goes when it is.

The pictures above show Crayon, Strawberry Milk, Dino Forest, Space Trip, Flower Letter and Diary Deco. Lavender, Sunset, Terminal and Manuscript are simpler and keep the app's own font.

## Use a theme

Open **Settings › Appearance › Theme** in the app and press **Get**. There is nothing to download from here.

## Make a theme

A theme of colours and fonts needs only a text editor. You can add your own drawings too. [MAKING.md](MAKING.md#making-a-theme) says how to make one and how to send it.

A theme you send is checked by a program, and then a person looks at its pictures and its text. Once accepted, it appears in the app the next time the list is published.

## Report a theme

If your drawing or brand is used here without your permission, open an [issue](../../issues). The theme is taken off the app's list while we look into it.

## Licence

- The themes and pictures in `themes/`: [CC BY 4.0](themes/LICENSE). Anyone may use and change them who names the `author` written in the theme.
- Everything else: [MIT](LICENSE).
- Fonts are not kept here. The app gets them from Google Fonts; each has its own licence.

## For maintainers

- `node check.mjs [folder]` says what is wrong with a theme. `parser.mjs` is the app's own reader, made from the app's source: do not change it here.
- `node build.mjs` checks every theme, packs each into `dist/<id>-<version>.peachtheme` and writes `catalog.json` here and in `dist/`. Commit `catalog.json`: it is the record of what is offered, and a theme that no longer matches it needs a higher `version`.
- Publishing is done by hand, from a maintainer's machine: first the `.peachtheme` files of `dist/`, `catalog.json` last. A name is never used again for other content, and files of older versions stay. This repository holds no secrets.
