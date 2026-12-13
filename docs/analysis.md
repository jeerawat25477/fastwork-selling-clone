# แกะหน้า fastwork.com/selling — บันทึกการวิเคราะห์

> ใช้ประกอบการพรีเซนต์ (Day 3 · 3.3) — วิเคราะห์เมื่อ 2026-12-12

## 1. Stack ของต้นฉบับ (ดูจากอะไร)

| สิ่งที่เห็น | ข้อสรุป |
|---|---|
| ไฟล์อยู่ใต้ `/_app/immutable/...` และ class แบบ `svelte-1p2vpne` | **SvelteKit** (Svelte compiler ใส่ hash ให้ CSS แต่ละ component) |
| ไม่มี `window.gsap`, `Lenis`, `lottie`, ไม่มี `<canvas>`/`<video>` | **ไม่ใช้ animation library** |
| เจอ `@keyframes` ราว 60 ตัว, `position: sticky` 4 จุด, `animation-timeline` 5 rule | animation ทั้งหมดเป็น **CSS ล้วน** + JS เล็กน้อยคอยอัปเดตตัวแปร |
| `@property --entered`, `--copy-in` ฯลฯ ใน keyframes | ใช้ **CSS custom property ที่ animate ได้** เป็น "ตัวเลข 0→1" แล้วให้ทุก property คำนวณจากตัวเลขนี้ |
| Font: `Google Sans`, `Playpen Sans` (ลายมือ) | เราเปลี่ยนเป็น **Apple system font** (`-apple-system`, SF Pro) ตามโจทย์ |

วิธีที่ใช้แกะ: เปิดหน้าใน browser แล้วรัน JS ใน DevTools เพื่อดู `document.styleSheets`, หา keyframes, หา element ที่ `position: sticky`, วัดความสูงของแต่ละ section และอ่าน inline style ของการ์ด

## 2. โครงหน้า (บน → ล่าง)

| # | Section | เทคนิค animation ของต้นฉบับ | ในโปรเจกต์นี้ |
|---|---|---|---|
| 1 | Hero — การ์ดผลงาน 10 ใบรอบหัวข้อ | การ์ดเริ่มเป็นวงแหวนเล็กหมุนอยู่กลางจอ แล้ว `--entered` 0→1 พาไปตำแหน่งจริง (rotate/translate/scale คำนวณจากค่าเดียว), ข้อความ blur→ชัด, ปุ่มมีแสง gradient วิ่งรอบขอบ, scroll ลงแล้วการ์ดกระจายออก | `Hero.svelte` — ใช้ค่าตำแหน่ง/มุมที่วัดได้จริง, `@property --entered` แบบเดียวกัน |
| 2 | People still need people | sticky + avatar เด้ง + การ์ด preview ลอยขึ้นมาขยายเต็มจอ | `People.svelte` — ขับด้วย `--p` (scroll progress) |
| 3 | Profile showcase (6 อาชีพ) | sticky, scroll แล้วเปลี่ยนแท็บ, URL hash เปลี่ยนตาม (`#profile-showcase-...`) | `ProfileShowcase.svelte` — รองรับเปิดลิงก์ที่มี hash แล้วกระโดดไปโปรไฟล์นั้น |
| 4 | Pain (พื้นมืด) | โน้ตกระดาษแปะลงมาทีละแผ่น (`pain-note-stick`) | `Pain.svelte` |
| 5 | Commission | แผ่นขาวเลื่อนทับพื้นมืด, เส้นใต้วาดเอง (`commission-underline-draw`), gradient กวาด (`commission-accent-sweep`) | `Commission.svelte` |
| 6 | Platform (4 ฟีเจอร์) | การ์ดหดเข้าที่, รีวิววิ่ง marquee, ช่อง search พิมพ์เอง (`typing-caret`), โล่ + เส้นประวิ่ง | `Platform.svelte` |
| 7 | App band | ไอคอนสั่น (`jiggle`), QR, เส้นใต้ลายมือ, เบลอหายตอน morph | `AppBand.svelte` |
| 8 | **ฉากปิดท้าย (morph)** | **ไม่ใช่ section แยก** — ถึงท้ายหน้าแล้ว scroll ต่อ แถบ nav ด้านบนจะค่อยๆ ขยาย (`--morph` 0→1) กลายเป็นแผ่นมืดเต็มจอ มีภาพผลงานเลื่อนขึ้นลง, "The future of work is coming." และ footer; scroll ขึ้นเพื่อหด | `Nav.svelte` + `actions/morph.ts` (มี unit test) |

## 3. แนวคิดหลักที่ได้เรียนรู้

1. **ตัวเลขเดียวคุมทุกอย่าง** — แทนที่จะเขียน keyframes แยกให้ rotate/translate/scale ต้นฉบับ animate แค่ `--entered` จาก 0→1 แล้วทุก property ใช้ `calc()` จากตัวนี้ ทำให้ปรับง่ายและ sync กันเสมอ
2. **Sticky track** — section สูงหลายจอ (เช่น 200vh) ข้างในมีกล่อง `position: sticky; height: 100vh` ส่วน JS แค่บอกว่า scroll ไปแล้วกี่ % (`--p`) ที่เหลือเป็นหน้าที่ CSS
3. **JS น้อยที่สุด** — JS ในโปรเจกต์นี้มีแค่ `src/lib/actions/scroll.ts` (คำนวณ progress + IntersectionObserver) และมี unit test

## 4. สิ่งที่ตั้งใจทำต่างจากต้นฉบับ

- โลโก้/ชื่อแบรนด์เป็นของเราเอง (`src/lib/brand.ts`) — ไม่ใช้โลโก้จริง
- รูปเป็น placeholder จาก picsum.photos, avatar เป็นตัวอักษรย่อสไตล์ Apple Contacts, ชื่อคนเป็นชื่อสมมติ
- มือถือ: ต้นฉบับมีการ์ดซ้อน 4 ใบบน hero — เวอร์ชันนี้ซ่อนการ์ดไว้ (ยังไม่ได้ทำ)
- `prefers-reduced-motion` ปิด animation ทั้งหมด

## 5. การใช้ AI (สำหรับเล่าในพรีเซนต์)

1. ให้ AI เปิดเว็บจริงใน browser แล้วรัน JS ตรวจ stack / keyframes / ขนาด section
2. AI เสนอว่าใช้ **SvelteKit + CSS** ให้ตรงกับต้นฉบับ (ตอนแรกจะใช้ Next.js — เปลี่ยนหลังแกะเจอ)
3. เขียน design doc + plan ใน `docs/superpowers/` แล้วค่อยลงมือ
4. ปัญหาที่เจอ:
   - ชื่อโดเมนพิมพ์ผิด (fastwook.com) และ fastwork.co ติด Cloudflare → ต้องใช้ fastwork.com
   - SvelteKit 3 ไม่มี alias `$lib` แล้ว ใช้ `#lib/...` (package imports) และต้องใส่นามสกุลไฟล์ `.ts`
   - test `progress()` คืนค่า `-0` แทน `0` → แก้เงื่อนไข clamp
   - CSS selector `:global(.is-visible) > .x` ถูก Svelte ตัดทิ้ง → ต้องผูกกับ class ที่ scoped (`.feature:global(.is-visible) > .x`)
   - grid item ล้นจอ → ใส่ `min-width: 0`
   - รอบแรกตกหล่นฉากปิดท้าย เพราะมันโผล่เฉพาะตอน scroll ต่อที่ท้ายหน้า — เจอจากการเทียบกับวิดีโอที่อัดจากเว็บจริง แล้วใช้ JS ส่อง `--morph` บนเว็บจริงขณะ scroll ถึงรู้ว่า nav คือตัวที่ขยาย
