# SHE3volution — Content Checklist

Everything you need to fill in before the site goes live.
Search for each `[PLACEHOLDER]` in `index.html` and replace it.

---

## 1. Business & Legal

| Item | Placeholder in HTML | Status |
|------|---------------------|--------|
| Australian Business Number | `[ABN 번호 기재 필요]` in footer | ☐ |
| Privacy Policy URL | `[PRIVACY_LINK]` | ☐ |
| Terms of Use URL | `[TERMS_LINK]` | ☐ |
| Business email | Already set to `hello@she3volution.com.au` — confirm this is live | ☐ |

---

## 2. Hero Section

| Item | Notes | Status |
|------|-------|--------|
| Korean headline (Option A — recommended) | Already written: *"커리어, 집, 돈—호주에서 오래 잘 살아가기 위한 진짜 질문들을 다룹니다."* Review and confirm | ☐ |
| Korean headline (Option B — alternative) | In HTML comment: *"호주에서의 삶, 체계적으로 생각하면 달라집니다."* — swap if preferred | ☐ |
| English sub-line | Already written: *"Structured content for Korean professionals in Australia."* Confirm | ☐ |

---

## 3. Podcast

| Item | Placeholder | Status |
|------|-------------|--------|
| Spotify podcast link | `[SPOTIFY_LINK]` (appears 5× in HTML) | ☐ |
| Apple Podcasts link | `[APPLE_PODCASTS_LINK]` (appears 4×) | ☐ |
| Google Podcasts link | `[GOOGLE_PODCASTS_LINK]` (appears 2×) | ☐ |
| RSS feed URL | `[RSS_LINK]` (appears 2×) | ☐ |
| Podcast player embed | Replace the `podcast-player` div block with an `<iframe>` from Spotify for Podcasters or Apple Podcasts | ☐ |
| Episode 01 title (Korean) | `[에피소드 제목을 입력하세요]` in EP.01 card | ☐ |
| Episode 01 date | `2025년 [월] [일]` in EP.01 card | ☐ |
| Episode 01 summary (1–2 sentences, Korean) | `[에피소드 내용을 한두 줄로 요약해서 입력하세요...]` | ☐ |
| Episode 01 listen link | `[EPISODE_1_LINK]` | ☐ |
| Episode 02 title, date, summary, link | Same pattern as EP.01 | ☐ |
| Episode 03 title, date, summary, link | Same pattern | ☐ |
| Episode 04 title, date, summary, link | Same pattern | ☐ |
| Episode 05 title, date, summary, link | Same pattern | ☐ |
| Episode 06 title, date, summary, link | Same pattern | ☐ |

---

## 4. Newsletter

| Item | Placeholder | Status |
|------|-------------|--------|
| Newsletter form action URL | `[NEWSLETTER_FORM_ACTION]` — see GITHUB_PAGES_GUIDE for options (Mailchimp, Beehiiv, etc.) | ☐ |
| Newsletter general link | `[NEWSLETTER_LINK]` in Links Hub | ☐ |
| Archive item 1 (title + link) | `[뉴스레터 제목 1]` and `[ARCHIVE_1_LINK]` | ☐ |
| Archive item 2 | Same pattern | ☐ |
| Archive item 3 | Same pattern | ☐ |
| Archive item 4 | Same pattern | ☐ |
| Archive item 5 | Same pattern | ☐ |
| Archive item 6 | Same pattern | ☐ |

---

## 5. Team

| Item | Placeholder | Status |
|------|-------------|--------|
| Host — full name (Korean or English) | `[호스트 이름 / HOST NAME]` | ☐ |
| Host — one-line bio (Korean, 1–2 sentences) | `[호스트 소개를 한두 줄로 입력하세요...]` | ☐ |
| Host — profile photo | Replace `<span class="team-photo-card__initial">H</span>` with `<img src="images/host.jpg" alt="[이름]">` | ☐ |
| Host — Instagram URL | `[HOST_INSTAGRAM]` | ☐ |
| Host — LinkedIn URL | `[HOST_LINKEDIN]` | ☐ |
| Editor — full name | `[에디터 이름 / EDITOR NAME]` | ☐ |
| Editor — one-line bio (Korean) | `[에디터 소개를 한두 줄로 입력하세요...]` | ☐ |
| Editor — profile photo | Same as Host pattern | ☐ |
| Editor — Instagram URL | `[EDITOR_INSTAGRAM]` | ☐ |
| Editor — LinkedIn URL | `[EDITOR_LINKEDIN]` | ☐ |
| Strategy — full name | `[이름 / STRATEGY NAME]` | ☐ |
| Strategy — one-line bio (Korean) | `[전략 담당자 소개를 한두 줄로 입력하세요...]` | ☐ |
| Strategy — profile photo | Same as Host pattern | ☐ |
| Strategy — Instagram URL | `[STRATEGY_INSTAGRAM]` | ☐ |
| Strategy — LinkedIn URL | `[STRATEGY_LINKEDIN]` | ☐ |

**Profile photo instructions:**
1. Create an `images/` folder in the project root
2. Add photos (recommended: square or portrait, at least 800×800px)
3. In `index.html`, inside each `.team-photo-card__photo` div:
   - Remove the `<span class="team-photo-card__initial">` line
   - Add: `<img src="images/YOUR-PHOTO.jpg" alt="[이름]">`

---

## 6. Social & Platform Links

| Item | Placeholder | Status |
|------|-------------|--------|
| Instagram profile URL | `[INSTAGRAM_LINK]` (appears 5×) | ☐ |
| LinkedIn page URL | `[LINKEDIN_LINK]` (appears 5×) | ☐ |
| YouTube channel URL | `[YOUTUBE_LINK]` (appears 3×) — mark as "준비 중" until live | ☐ |

---

## 7. Contact Form

| Item | Notes | Status |
|------|-------|--------|
| Contact form action URL | `[CONTACT_FORM_ACTION]` — use Formspree or Netlify Forms (see GITHUB_PAGES_GUIDE) | ☐ |
| Confirm business email in contact section | `hello@she3volution.com.au` — set up this mailbox | ☐ |

---

## 8. SEO & Meta

| Item | Location | Status |
|------|----------|--------|
| Confirm meta description (Korean + English) | `<meta name="description">` in `<head>` | ☐ |
| Add favicon | Add `<link rel="icon" href="favicon.ico">` in `<head>` and add `favicon.ico` file | ☐ |
| Add OG image | Add `<meta property="og:image" content="URL">` for social sharing preview | ☐ |
| Confirm canonical URL in OG tags | `<meta property="og:url">` — update to final domain | ☐ |

---

## 9. Final Review Before Launch

- [ ] All `[PLACEHOLDER]` text removed from index.html
- [ ] All links tested (podcast platforms, social media, newsletter)
- [ ] Forms tested end-to-end (submit and receive email)
- [ ] Mobile layout tested (iPhone + Android)
- [ ] All team member names, bios, and photos in place
- [ ] Episode titles, dates, and summaries entered
- [ ] Archive newsletter links active
- [ ] ABN confirmed and entered
- [ ] Privacy Policy and Terms of Use pages live (link them or create them)
- [ ] Domain connected (if using custom domain)
- [ ] HTTPS enforced in GitHub Pages settings

---

## Tone Reminders (for content you write)

When filling in bios, episode summaries, and newsletter text:

- Write Korean that is natural and conversational — not formal or stiff
- No exclamation marks in copy
- No phrases like "최고", "대박", "강력 추천"
- Keep sentences shorter than you would in formal writing
- Episode summaries: describe the topic, not the outcome ("이번 회에서는 X를 다룹니다" not "X를 알면 인생이 달라집니다")
- Bios: focus on background and role, not personal cheerleading

---

*SHE3 Pty Ltd — Content checklist for site launch.*
