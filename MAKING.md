# 테마 만들기

[English below](#making-a-theme)

테마는 색, 글꼴 이름, 정해진 모양 이름, 그림으로 된 파일 하나입니다. 프로그램 코드는 들어가지 않습니다.

## 파일 하나로 시작하기

1. 앱의 **설정 › 모양 › 테마**에서 바탕으로 쓸 테마를 고르고 **지금 테마를 파일로 저장**을 누릅니다.
2. 저장한 `.peachtheme` 파일을 글 편집기로 열어 고칩니다.
3. `id`와 `name`을 새로 짓습니다. `id`는 앱이 테마를 구별하는 이름입니다. 다른 테마와 겹치지 않게 `com.example.my-theme`처럼 영어 소문자, 숫자, 점, `-`로 적습니다. `name`은 목록에 보이는 이름입니다.
4. 같은 화면의 **테마 파일 가져오기**로 고친 파일을 고릅니다. 앱에 바로 적용됩니다.

다시 고칠 때는 `id`를 그대로 두고 2번과 4번만 되풀이합니다. 색, 글꼴, 모양만 바꾼다면 여기까지면 됩니다. 직접 그린 그림을 넣으려면 아래 [보내기](#보내기)의 1번부터 6번까지 따라 합니다. 보내지 않고 혼자 써도 됩니다.

## 파일에 쓰는 것

| 이름 | 내용 |
| --- | --- |
| `name` | 테마 이름. `ko`와 `en` |
| `author` | 앱에 보일 만든 이의 이름 |
| `licence` | 이곳에 올리는 테마는 모두 `CC BY 4.0` |
| `light`, `dark` | 밝은 화면과 어두운 화면의 색. `paper`, `ink`, `accent` 같은 색을 이 안에 적습니다. 둘 중 하나만 있어도 됩니다 |
| `corner` | 모서리의 둥근 정도. 0부터 2까지이고 1이 기본입니다 |
| `fonts` | `text`는 본문 글꼴, `title`은 제목 글꼴. `app`이 `true`이면 앱 전체에 씁니다. `megabytes`는 두 글꼴 파일의 크기를 더한 값(MB)이고, 모르면 적지 않아도 됩니다 |
| `shape` | 모양. 아래 표의 이름만 쓸 수 있습니다 |
| `background` | 메모 글 뒤에 까는 그림. 글이 잘 보이도록 앱이 옅게 만듭니다 |
| `pictures` | `list`는 목록 뒤의 무늬, `corner`는 목록 아래의 그림, `empty`는 빈 화면의 그림 |

색은 `#f7efdc`처럼 적습니다. `paper`(종이), `ink`(글자), `accent`(단추와 링크)는 꼭 있어야 합니다. 나머지는 적지 않으면 앱이 이 세 색에서 만듭니다: `list`, `side`, `grouped`, `float`, `soft`, `line`, `edge`, `mark`, `tint`, `chosen`.

| `shape` | 쓸 수 있는 이름 |
| --- | --- |
| `buttons` | `plain` `pebble` `sticker` `tape` `sketch` |
| `cards` | `flat` `outline` `sticker` `paper` `sketch` |
| `line` | `solid` `dashed` `dotted` `wavy` |
| `check` | `circle` `heart` `star` `flower` `paw` |
| `title` | `none` `marker` `wavy` |
| `border` | 테두리 굵기. 0부터 3까지 |

그림은 `{ "image": "paper.webp", "tile": 240 }`처럼 적습니다. `image`는 그림이고 `tile`은 무늬 한 칸의 너비(16~1024)입니다. `tile`을 빼면 그림 한 장이 화면을 채웁니다. 어두운 화면에 다른 그림을 쓰려면 `"dark": "paper-dark.webp"`를 더합니다. 그림은 PNG, JPEG, WebP이고 하나에 512KB, 가로와 세로 각각 2048픽셀까지입니다. 테마 전체는 2MB까지입니다.

## 지킬 것

- 그림은 직접 그린 것만 넣습니다. 알려진 캐릭터, 상표, 다른 작가의 그림은 넣지 않습니다.
- 그림에 글자를 넣지 않습니다.
- 글꼴은 파일을 넣지 않고 [Google Fonts](https://fonts.google.com)에 있는 이름만 적습니다. 한글이 없는 글꼴은 한글이 시스템 글꼴로 보입니다.
- 이곳에 올린 테마는 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.ko)으로 공개됩니다. 누구나 만든 이를 밝히고 쓰거나 고칠 수 있습니다.

## 보내기

1. 이 저장소를 GitHub에서 내 계정으로 복사(Fork)하고 컴퓨터에 내려받습니다.
2. `themes/` 안에 새 폴더를 만듭니다. 폴더 이름에는 영어 소문자, 숫자, `-`만 씁니다.
3. 폴더에 `theme.json`과 그림 파일을 넣습니다. `theme.json`은 앱에서 저장한 테마 파일과 쓰는 법이 같습니다. 그림 자리에는 파일 이름만 적습니다. `themes/crayon/`을 보기로 삼으면 쉽습니다.
4. 테마를 적용한 앱의 메모 목록을 찍어 `preview.webp`로 넣습니다. 가로 336, 세로 216픽셀 정도이고 35KB까지입니다.
5. [Node.js](https://nodejs.org)를 설치합니다. 터미널(명령을 입력하는 창)에서 내려받은 저장소의 폴더로 이동해 `node check.mjs <폴더 이름>`을 입력합니다. `good`이 나오면 됩니다. 아니면 고칠 곳이 나옵니다.
6. `node build.mjs <폴더 이름>`을 입력하면 `tries/` 폴더에 `<폴더 이름>.peachtheme` 파일이 생깁니다. 이 파일을 앱을 쓰는 기기로 옮기고 **테마 파일 가져오기**로 열어 밝은 화면과 어두운 화면을 모두 확인합니다.
7. 만든 폴더를 내 계정의 저장소에 올리고, 이 저장소로 풀 리퀘스트(반영해 달라는 요청)를 보냅니다. `.peachtheme` 파일과 `catalog.json`은 넣지 않습니다.

이미 올라간 테마를 고칠 때는 `version`을 1 올립니다.

---

# Making a theme

A theme is one file of colours, names of fonts, names of shapes from a fixed list, and pictures. It holds no program code.

## Start from a file

1. In the app open **Settings › Appearance › Theme**, choose a theme to start from and press **Save this theme as a file**.
2. Open the saved `.peachtheme` file in a text editor and change it.
3. Give it a new `id` and `name`. The app tells themes apart by `id`: small letters, digits, dots and `-`, such as `com.example.my-theme`. `name` is what the list shows.
4. On the same screen press **Add a theme file** and choose your file. The app changes at once.

After each change repeat steps 2 and 4 and keep the `id`. If you change only colours, fonts and shapes, this is all. To put your own drawings in, follow steps 1 to 6 of [Send it](#send-it); you may keep the theme to yourself.

## What goes into the file

| Name | What it is |
| --- | --- |
| `name` | the theme's name: `ko` and `en`, one is enough |
| `author` | your name as the app shows it |
| `licence` | `CC BY 4.0` for every theme offered here |
| `light`, `dark` | the colours of the light and the dark screen (`paper`, `ink`, `accent` and so on go inside); one of the two is enough |
| `corner` | how round the corners are, 0 to 2; 1 is usual |
| `fonts` | `text` for the text, `title` for titles; `app`: `true` uses the text font in the whole app; `megabytes` is the size of both files together, and may be left out |
| `shape` | shapes, by the names in the table below |
| `background` | a picture behind the text of a note; the app makes it pale so that the text stays readable |
| `pictures` | `list`: a pattern behind the list; `corner`: a drawing below the list; `empty`: a drawing for an empty screen |

Colours are written as `#f7efdc`. `paper`, `ink` (the text) and `accent` (buttons and links) are needed. The app makes the others from these three unless you give them: `list`, `side`, `grouped`, `float`, `soft`, `line`, `edge`, `mark`, `tint`, `chosen`.

| `shape` | Names |
| --- | --- |
| `buttons` | `plain` `pebble` `sticker` `tape` `sketch` |
| `cards` | `flat` `outline` `sticker` `paper` `sketch` |
| `line` | `solid` `dashed` `dotted` `wavy` |
| `check` | `circle` `heart` `star` `flower` `paw` |
| `title` | `none` `marker` `wavy` |
| `border` | width of the outlines, 0 to 3 |

A picture is written as `{ "image": "paper.webp", "tile": 240 }`. `tile` is the width of one piece of a pattern, 16 to 1024; without it one picture fills the screen. For another picture on the dark screen add `"dark": "paper-dark.webp"`. Pictures are PNG, JPEG or WebP, at most 512 KB and 2048 pixels wide and high each. A whole theme is at most 2 MB.

## Rules

- Your own drawings only. No known characters, no brands, nobody else's art.
- No letters in pictures.
- No font files: only names found on [Google Fonts](https://fonts.google.com). Letters a font lacks are shown in the system's font.
- A theme offered here is given out under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/): anyone may use and change it if they name you.

## Send it

1. Fork this repository on GitHub and download your copy.
2. Make a new folder in `themes/`. Its name has small letters, digits and `-` only.
3. Put `theme.json` and the pictures into it. `theme.json` is written like the file the app saves, with the names of the picture files in place of the pictures. `themes/crayon/` is a good example.
4. Add `preview.webp`: a picture of the list of notes in the app with your theme, about 336 by 216 pixels, at most 35 KB.
5. Install [Node.js](https://nodejs.org). In a terminal, go to the folder of the repository and run `node check.mjs <folder>`. It says `good`, or what to change.
6. Run `node build.mjs <folder>`: it writes `<folder>.peachtheme` into `tries/`. Move it to the device with the app, open it with **Add a theme file** and look at both the light and the dark screen.
7. Push the folder to your copy and send it as a pull request to this repository, without `.peachtheme` files and without `catalog.json`.

When you change a theme that is already offered, raise its `version` by 1.
