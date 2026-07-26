# py-islamic-prayer-utility

> A beautiful, lightweight CLI tool that displays accurate Islamic prayer times, Hijri date, and Sunnah times — right in your terminal.

<div align="center">

![Islamic Prayer Utility](https://img.shields.io/badge/Islamic-Prayer%20Times-0D7377?style=for-the-badge&logo=star&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-18+-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)
![Made with ❤️](https://img.shields.io/badge/Made%20with-%E2%9D%A4%EF%B8%8F-red?style=for-the-badge)

</div>

---

## ✨ Features

- **Accurate Prayer Times** — Powered by the [Adhan](https://github.com/batoulapps/adhan-js) library using the Muslim World League calculation method
- **Hijri Date** — Displays today's Islamic (Hijri) date alongside the Gregorian date
- **Auto-Detect Location** — Uses IP-based geolocation to find your coordinates automatically
- **Sunnah Times** — Shows the middle of the night and last third of the night
- **Next Prayer Countdown** — Tells you the next prayer and how much time is left
- **Zero Config** — Just run and go!

---

## 📸 Screenshots

### Terminal Output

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

---

## 🚀 Quick Start

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later)
- [npm](https://www.npmjs.com/) (comes with Node.js)

### Installation

```bash
# Clone the repository
git clone https://github.com/irfancode/islamic-prayer-utility.git

# Navigate to the project directory
cd islamic-prayer-utility

# Install dependencies
npm install
```

### Usage

```bash
# Run the utility
npm start

# Or directly with Node
node index.js
```

That's it! The utility will:

1. Detect your location automatically via IP
2. Calculate accurate prayer times for your area
3. Display today's Hijri date
4. Show Sunnah times (middle of night, last third)
5. Tell you the next prayer and countdown

---

## 📖 How It Works

| Feature | Description |
|---------|-------------|
| **Geolocation** | Uses `ip-api.com` to detect your latitude and longitude. Falls back to Mecca if detection fails. |
| **Prayer Calculation** | Uses the [Adhan](https://github.com/batoulapps/adhan-js) library with Muslim World League method and Shafi madhab |
| **Hijri Date** | Uses [moment-hijri](https://github.com/xsoh/moment-hijri) for accurate Islamic calendar conversion |
| **Next Prayer** | Compares current time with all prayer times to find the next one and calculates remaining time |

---

## ⚙️ Configuration

Want to customize the calculation method? Edit `index.js` and modify these lines:

```javascript
// Change calculation method
const params = adhan.CalculationMethod.MuslimWorldLeague();

// Other available methods:
// adhan.CalculationMethod.NorthAmerica()
// adhan.CalculationMethod.Egyptian()
// adhan.CalculationMethod.Makkah()
// adhan.CalculationMethod.Karachi()
// adhan.CalculationMethod.Tehran()
// adhan.CalculationMethod.Gulf()
// adhan.CalculationMethod.Kuwait()
// adhan.CalculationMethod.Qatar()
// adhan.CalculationMethod.Singapore()
// adhan.CalculationMethod.Turkey()
// adhan.CalculationMethod.Tehran()
// adhan.CalculationMethod.Diyanet()
// adhan.CalculationMethod.ISEA()
// adhan.CalculationMethod.Kemenag()
// adhan.CalculationMethod.MoonsightingCommittee()
// adhan.CalculationMethod.Dubai()
// adhan.CalculationMethod.JAKIM()
// adhan.CalculationMethod.Tunisia()
// adhan.CalculationMethod.Algeria()
// adhan.CalculationMethod.KEMENAG()
// adhan.CalculationMethod.Morocco()
// adhan.CalculationMethod.Community()

// Change madhab (for Asr calculation)
params.madhab = adhan.Madhab.Shafi;
// or: adhan.Madhab.Hanafi()
```

---

## 🌍 Supported Prayer Methods

The utility supports all major Islamic organizations' calculation methods including:

- Muslim World League
- ISNA (North America)
- Egyptian General Authority of Survey
- Umm Al-Qura University, Makkah
- University of Islamic Sciences, Karachi
- Institute of Geophysics, Tehran
- Gulf Region
- Kuwait
- Qatar
- Majlis Ugama Islam Singapura, Singapore
- Turkish Directorate of Religious Affairs
- And many more!

---

## 🛠️ Project Structure

```
islamic-prayer-utility/
├── index.js          # Main application file
├── package.json      # Project metadata and dependencies
├── .gitignore        # Git ignore rules
├── screenshots/      # Screenshots and output examples
└── blog-post.md      # Blog post about this project
```

---

## 📦 Dependencies

| Package | Purpose |
|---------|---------|
| [adhan](https://www.npmjs.com/package/adhan) | Accurate Islamic prayer time calculations |
| [moment-hijri](https://www.npmjs.com/package/moment-hijri) | Hijri (Islamic) date conversion |

---

## 💡 Use Cases

- **Daily Reminder** — Run it every morning to know your prayer schedule
- **Terminal Dashboard** — Add it to your terminal startup script or dotfiles
- **Travel** — Works anywhere in the world with auto-detection
- **Learning** — Great for understanding how prayer times are calculated
- **Fun Project** — Built with love as a personal passion project!

---

## 🤝 Contributing

Contributions are welcome! Feel free to:

- Report bugs or suggest features
- Submit pull requests
- Share how you use this tool

---

## 📜 License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- [Adhan JS](https://github.com/batoulapps/adhan-js) — For the incredibly accurate prayer time calculations
- [moment-hijri](https://github.com/xsoh/moment-hijri) — For Hijri date conversion
- [ip-api](https://ip-api.com/) — For free IP-based geolocation

---

<div align="center">

**Built with ❤️ by [Irfan](https://github.com/irfancode)**

*بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ*

*"Indeed, prayer has been decreed upon the believers at specified times."* — Quran 4:103

</div>
