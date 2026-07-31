# Building an Islamic Prayer Utility: A Fun CLI Project I Love

> *"Indeed, prayer has been decreed upon the believers at specified times."* — Quran 4:103

---

As a Muslim developer, I've always wanted to merge my faith with my passion for coding. There's something deeply satisfying about writing code that serves a spiritual purpose — something I can use every single day, and that reminds me of my connection to Allah.

So I built **Islamic Prayer Utility** — a lightweight, beautiful CLI tool that displays accurate prayer times, Hijri date, and Sunnah times right in my terminal.

And honestly? I love this little project. Let me tell you why.

---

## The Inspiration

Every morning, I check prayer times on my phone or a website. But as someone who lives in the terminal, I thought: *why not bring this into my development workflow?*

I wanted something that:
- Works instantly with zero UI friction
- Auto-detects my location (especially useful when traveling)
- Shows the Hijri date alongside prayer times
- Tells me the next prayer and how much time I have
- Looks beautiful in my terminal

So I built it. And it turned out better than I expected.

---

## How It Works

The utility is deceptively simple — just one file, two dependencies, and it does everything you need.

### The Magic Behind the Scenes

**1. Auto-Detection of Location**

```javascript
const response = await fetch('http://ip-api.com/json/?fields=lat,lon,city,country');
const data = await response.json();
```

The tool uses IP-based geolocation to find your coordinates. No API keys, no configuration. If it can't detect your location, it gracefully falls back to Mecca coordinates.

**2. Prayer Time Calculations**

```javascript
const params = adhan.CalculationMethod.MuslimWorldLeague();
params.madhab = adhan.Madhab.Shafi;

const prayerTimes = new adhan.PrayerTimes(
  new adhan.Coordinates(latitude, longitude),
  date,
  params
);
```

The heavy lifting is done by the incredible [Adhan JS](https://github.com/batoulapps/adhan-js) library, which uses astronomical calculations to determine prayer times with remarkable accuracy. It accounts for your exact latitude, longitude, and the sun's position.

**3. Hijri Date Conversion**

```javascript
const m = moment(date);
const hijriDay = m.iDate();
const hijriMonth = m.iMonth();
const hijriYear = m.iYear();
```

Using [moment-hijri](https://github.com/xsoh/moment-hijri), the tool converts today's Gregorian date to the Islamic calendar, giving you the full Hijri date with month names.

**4. Next Prayer Countdown**

```javascript
const nextPrayer = prayers.find(p => p.time > now);
const diff = nextPrayer.time - now;
const hours = Math.floor(diff / (1000 * 60 * 60));
const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
```

The tool compares the current time against all prayer times to find the next one and calculates the remaining hours and minutes.

---

## What It Looks Like

Here's a sample output from my terminal:

```
══════════════════════════════════════════════════
   ISLAMIC PRAYER TIMES & HIJRI DATE
══════════════════════════════════════════════════

📍 Location:
   Singapore, Singapore
   Coordinates: 1.3600°N, 103.8920°E

📅 Gregorian Date:
   Thursday, April 2, 2026

🌙 Islamic (Hijri) Date:
   14 Shawwal 1447 AH

🕌 Prayer Times:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Fajr:        5:55 AM
   Sunrise:     7:04 AM
   Dhuhr:       1:09 PM
   Asr:         4:15 PM
   Maghrib:     7:12 PM
   Isha:        8:17 PM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📖 Sunnah Times:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Middle of Night:  12:34 AM
   Last Third:       2:21 AM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

⏰ Next Prayer: Dhuhr at 1:09 PM
   Time remaining: 3h 51m
```

Clean, informative, and beautiful — all in plain text.

---

## Why I Love This Project

### 1. It's Practical

I use this every single day. It's not a throwaway tutorial project — it's genuinely useful. I run it every morning to plan my day around prayer times.

### 2. It's Portable

Because it auto-detects location, I can use it anywhere in the world. Traveling for work? No problem. It just works.

### 3. It's Simple

One file. Two dependencies. No build step. No framework. Just clean, readable JavaScript that does exactly what it needs to do.

### 4. It's Customizable

Want to use a different calculation method? Change one line. Prefer Hanafi madhab for Asr? One line. The simplicity makes it incredibly easy to adapt.

### 5. It Connects Faith and Code

This is the most meaningful part. Writing code that reminds me of my prayers, that helps me stay connected to my faith — that's something special. It's a small act of worship through technology.

---

## How to Use It

Getting started takes less than a minute:

```bash
# Clone the repo
git clone https://github.com/irfancode/islamic-prayer-utility.git
cd islamic-prayer-utility

# Install and run
npm install
npm start
```

That's it. No configuration needed.

---

## What I Learned

Building this project reinforced some important lessons:

- **Simplicity is powerful.** You don't need React, TypeScript, or a complex build system for everything. Sometimes a single JavaScript file is all you need.
- **Great libraries exist for everything.** The Adhan library is incredibly well-built and made the complex astronomical calculations trivial.
- **Personal projects are the best projects.** When you build something you actually use, the quality naturally improves because you care about it.
- **Terminal UI can be beautiful.** With just Unicode characters and good formatting, you can create something that looks great without any graphical interface.

---

## What's Next?

This is a fun project, and I have some ideas for enhancements:

- **Qibla direction** calculation
- **Notification support** for prayer reminders
- **Multiple calculation methods** as a CLI option
- **JSON output mode** for integration with other tools
- **Daily Hadith or Ayah** display

But for now, I'm happy with where it is. It does what I need, it looks good, and I use it daily.

---

## The Code

The entire project is open source and available on GitHub:

**[github.com/irfancode/islamic-prayer-utility](https://github.com/irfancode/islamic-prayer-utility)**

Feel free to star it, fork it, or use it. And if you find it useful, I'd love to hear from you!

---

## Final Thoughts

This project started as a simple idea: *what if I could check prayer times without leaving my terminal?* It grew into something I genuinely love using every day.

It's a reminder that the best projects aren't always the most complex ones. Sometimes the best projects are the ones that solve a real problem in your life, that you care about, and that bring a little bit of joy to your daily routine.

For me, this project does all of that — and it helps me remember my prayers. What more could I ask for?

---

*بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ*

*Built with ❤️ and faith.*

---

**Tags:** #JavaScript #CLI #Islamic #OpenSource #FunProject #NodeJS #DeveloperTools #MuslimDeveloper
