const adhan = require('adhan');
const moment = require('moment-hijri');

/**
 * Get user's coordinates using IP-based geolocation
 * Falls back to default coordinates (Mecca) if geolocation fails
 */
async function getCoordinates() {
  try {
    const response = await fetch('http://ip-api.com/json/?fields=lat,lon,city,country');
    const data = await response.json();
    
    if (data.lat && data.lon) {
      return {
        latitude: data.lat,
        longitude: data.lon,
        city: data.city || 'Unknown',
        country: data.country || 'Unknown'
      };
    }
    throw new Error('Invalid coordinates received');
  } catch (error) {
    console.warn('⚠️  Could not detect location automatically. Using Mecca as default.');
    console.warn('   You can specify coordinates manually by editing this file.\n');
    return {
      latitude: 21.4225,
      longitude: 39.8262,
      city: 'Mecca',
      country: 'Saudi Arabia'
    };
  }
}

/**
 * Get Islamic (Hijri) date for today
 */
function getIslamicDate(date = new Date()) {
  const m = moment(date);
  
  const hijriDay = m.iDate();
  const hijriMonth = m.iMonth();
  const hijriYear = m.iYear();
  
  const hijriMonths = [
    'Muharram', 'Safar', 'Rabi al-Awwal', 'Rabi al-Thani',
    'Jumada al-Ula', 'Jumada al-Thani', 'Rajab', 'Shaban',
    'Ramadan', 'Shawwal', 'Dhu al-Qadah', 'Dhu al-Hijjah'
  ];
  
  return {
    day: hijriDay,
    month: hijriMonths[hijriMonth],
    year: hijriYear,
    formatted: `${hijriDay} ${hijriMonths[hijriMonth]} ${hijriYear} AH`
  };
}

/**
 * Format time in 12-hour format
 */
function formatTime(date) {
  if (!date) return 'N/A';
  let hours = date.getHours();
  const minutes = date.getMinutes();
  const ampm = hours >= 12 ? 'PM' : 'AM';
  
  hours = hours % 12;
  hours = hours ? hours : 12;
  const minutesStr = minutes < 10 ? '0' + minutes : minutes;
  
  return `${hours}:${minutesStr} ${ampm}`;
}

/**
 * Calculate and display prayer times
 */
function displayPrayerTimes(coordinates) {
  const date = new Date();
  const params = adhan.CalculationMethod.MuslimWorldLeague();
  
  params.madhab = adhan.Madhab.Shafi;
  
  const prayerTimes = new adhan.PrayerTimes(
    new adhan.Coordinates(coordinates.latitude, coordinates.longitude),
    date,
    params
  );
  
  const sunnahTimes = new adhan.SunnahTimes(prayerTimes);
  
  console.log('📍 Location:');
  console.log(`   ${coordinates.city}, ${coordinates.country}`);
  console.log(`   Coordinates: ${coordinates.latitude.toFixed(4)}°N, ${coordinates.longitude.toFixed(4)}°E\n`);
  
  console.log('📅 Gregorian Date:');
  console.log(`   ${date.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}\n`);
  
  const islamicDate = getIslamicDate(date);
  console.log('🌙 Islamic (Hijri) Date:');
  console.log(`   ${islamicDate.formatted}\n`);
  
  console.log('🕌 Prayer Times:');
  console.log('━'.repeat(40));
  console.log(`   Fajr:        ${formatTime(prayerTimes.fajr)}`);
  console.log(`   Sunrise:     ${formatTime(prayerTimes.sunrise)}`);
  console.log(`   Dhuhr:       ${formatTime(prayerTimes.dhuhr)}`);
  console.log(`   Asr:         ${formatTime(prayerTimes.asr)}`);
  console.log(`   Maghrib:     ${formatTime(prayerTimes.maghrib)}`);
  console.log(`   Isha:        ${formatTime(prayerTimes.isha)}`);
  console.log('━'.repeat(40));
  
  console.log('\n📖 Sunnah Times:');
  console.log('━'.repeat(40));
  console.log(`   Middle of Night:  ${formatTime(sunnahTimes.middleOfTheNight)}`);
  console.log(`   Last Third:       ${formatTime(sunnahTimes.lastThirdOfTheNight)}`);
  console.log('━'.repeat(40));
  
  // Show next prayer
  const now = new Date();
  const prayers = [
    { name: 'Fajr', time: prayerTimes.fajr },
    { name: 'Sunrise', time: prayerTimes.sunrise },
    { name: 'Dhuhr', time: prayerTimes.dhuhr },
    { name: 'Asr', time: prayerTimes.asr },
    { name: 'Maghrib', time: prayerTimes.maghrib },
    { name: 'Isha', time: prayerTimes.isha }
  ];
  
  const nextPrayer = prayers.find(p => p.time > now);
  
  if (nextPrayer) {
    const diff = nextPrayer.time - now;
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    
    console.log(`\n⏰ Next Prayer: ${nextPrayer.name} at ${formatTime(nextPrayer.time)}`);
    console.log(`   Time remaining: ${hours}h ${minutes}m`);
  } else {
    console.log('\n⏰ All prayers for today have passed. May Allah accept your prayers.');
  }
  
  console.log('');
}

/**
 * Main function
 */
async function main() {
  console.log('\n' + '═'.repeat(50));
  console.log('   ISLAMIC PRAYER TIMES & HIJRI DATE');
  console.log('═'.repeat(50) + '\n');
  
  const coordinates = await getCoordinates();
  displayPrayerTimes(coordinates);
}

main().catch(console.error);
