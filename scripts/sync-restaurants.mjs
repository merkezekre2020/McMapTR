import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import process from 'node:process';

const OUTPUT_FILE = resolve('src/data/restaurants.json');
const SOURCE_URL = 'https://www.mcdonalds.com.tr/restaurants/getstores';

const PROVINCE_ALIASES = [
  ['adana', 'Adana'],
  ['adiyaman', 'Adıyaman'],
  ['afyonkarahisar', 'Afyonkarahisar'],
  ['afyon', 'Afyon'],
  ['agri', 'Ağrı'],
  ['ağri', 'Ağrı'],
  ['aksaray', 'Aksaray'],
  ['amasya', 'Amasya'],
  ['ankara', 'Ankara'],
  ['antalya', 'Antalya'],
  ['ardahan', 'Ardahan'],
  ['artvin', 'Artvin'],
  ['aydin', 'Aydın'],
  ['aydın', 'Aydın'],
  ['balikesir', 'Balıkesir'],
  ['balıkesir', 'Balıkesir'],
  ['bartin', 'Bartın'],
  ['bartın', 'Bartın'],
  ['batman', 'Batman'],
  ['bayburt', 'Bayburt'],
  ['bilecik', 'Bilecik'],
  ['bingol', 'Bingöl'],
  ['bingöl', 'Bingöl'],
  ['bitlis', 'Bitlis'],
  ['bolu', 'Bolu'],
  ['burdur', 'Burdur'],
  ['bursa', 'Bursa'],
  ['canakkale', 'Çanakkale'],
  ['çanakkale', 'Çanakkale'],
  ['cankiri', 'Çankırı'],
  ['çankırı', 'Çankırı'],
  ['corum', 'Çorum'],
  ['çorum', 'Çorum'],
  ['denizli', 'Denizli'],
  ['diyarbakir', 'Diyarbakır'],
  ['diyarbakır', 'Diyarbakır'],
  ['duzce', 'Düzce'],
  ['düzce', 'Düzce'],
  ['edirne', 'Edirne'],
  ['elazig', 'Elazığ'],
  ['elazığ', 'Elazığ'],
  ['erzincan', 'Erzincan'],
  ['erzurum', 'Erzurum'],
  ['eskisehir', 'Eskişehir'],
  ['eskişehir', 'Eskişehir'],
  ['gaziantep', 'Gaziantep'],
  ['giresun', 'Giresun'],
  ['gumushane', 'Gümüşhane'],
  ['gümüşhane', 'Gümüşhane'],
  ['hakkari', 'Hakkari'],
  ['hatay', 'Hatay'],
  ['isparta', 'Isparta'],
  ['mersin', 'Mersin'],
  ['istanbul anadolu', 'İstanbul'],
  ['istanbul avrupa', 'İstanbul'],
  ['istanbul', 'İstanbul'],
  ['izmir', 'İzmir'],
  ['kahramanmaras', 'Kahramanmaraş'],
  ['kahramanmaraş', 'Kahramanmaraş'],
  ['karabuk', 'Karabük'],
  ['karabük', 'Karabük'],
  ['karaman', 'Karaman'],
  ['kars', 'Kars'],
  ['kastamonu', 'Kastamonu'],
  ['kayseri', 'Kayseri'],
  ['kirikkale', 'Kırıkkale'],
  ['kırıkkale', 'Kırıkkale'],
  ['kirklareli', 'Kırklareli'],
  ['kırklareli', 'Kırklareli'],
  ['kirsehir', 'Kırşehir'],
  ['kırşehir', 'Kırşehir'],
  ['kilis', 'Kilis'],
  ['kocaeli', 'Kocaeli'],
  ['konya', 'Konya'],
  ['kutahya', 'Kütahya'],
  ['kütahya', 'Kütahya'],
  ['malatya', 'Malatya'],
  ['manisa', 'Manisa'],
  ['mardin', 'Mardin'],
  ['muğla', 'Muğla'],
  ['mugla', 'Muğla'],
  ['mus', 'Muş'],
  ['muş', 'Muş'],
  ['nevsehir', 'Nevşehir'],
  ['nevşehir', 'Nevşehir'],
  ['nigde', 'Niğde'],
  ['niğde', 'Niğde'],
  ['ordu', 'Ordu'],
  ['osmaniye', 'Osmaniye'],
  ['rize', 'Rize'],
  ['sakarya', 'Sakarya'],
  ['samsun', 'Samsun'],
  ['siirt', 'Siirt'],
  ['sinop', 'Sinop'],
  ['sivas', 'Sivas'],
  ['sanliurfa', 'Şanlıurfa'],
  ['şanlıurfa', 'Şanlıurfa'],
  ['sirnak', 'Şırnak'],
  ['şırnak', 'Şırnak'],
  ['tekirdag', 'Tekirdağ'],
  ['tekirdağ', 'Tekirdağ'],
  ['tokat', 'Tokat'],
  ['trabzon', 'Trabzon'],
  ['tunceli', 'Tunceli'],
  ['usak', 'Uşak'],
  ['uşak', 'Uşak'],
  ['van', 'Van'],
  ['yalova', 'Yalova'],
  ['yozgat', 'Yozgat'],
  ['zonguldak', 'Zonguldak'],
];

const DISTRICT_REJECT_PATTERNS = [
  /\bmah(?:allesi|\.?)\b/i,
  /\bmahalle(?:si)?\b/i,
  /\bcad(?:desi|\.?)\b/i,
  /\bcd\.?\b/i,
  /\bsok(?:ak|\.?)\b/i,
  /\bsk\.?\b/i,
  /\bbul(?:varı|\.?)\b/i,
  /\bblv\.?\b/i,
  /\byolu\b/i,
  /\bmevkii\b/i,
  /\bavm\b/i,
  /\biş\s*mrk\b/i,
  /\biş\s*merkezi\b/i,
  /\bno[:\.]?\s*\d+/i,
];

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function normalizeTime(timeSpan) {
  if (!timeSpan) {
    return null;
  }

  if (
    timeSpan.Ticks === 0 &&
    timeSpan.Hours === 0 &&
    timeSpan.Minutes === 0 &&
    timeSpan.Seconds === 0
  ) {
    return null;
  }

  const hours = String(timeSpan.Hours).padStart(2, '0');
  const minutes = String(timeSpan.Minutes).padStart(2, '0');
  return `${hours}:${minutes}`;
}

function findProvince(address) {
  const lower = address.toLocaleLowerCase('tr-TR');
  const aliases = [...PROVINCE_ALIASES].sort((left, right) => right[0].length - left[0].length);

  for (const [alias, province] of aliases) {
    const pattern = new RegExp(`(^|[^\\p{L}\\p{N}])${escapeRegExp(alias)}($|[^\\p{L}\\p{N}])`, 'iu');
    const match = lower.match(pattern);
    if (!match) {
      continue;
    }

    const index = match.index ?? lower.indexOf(alias);
    if (index < 0) {
      continue;
    }

    return { province, index };
  }

  return { province: 'Türkiye', index: address.length };
}

function findDistrict(address, province, provinceIndex) {
  if (province === 'Türkiye') {
    return null;
  }

  const prefix = address.slice(0, provinceIndex).replace(/[\s,/-]+$/g, '').trim();
  if (!prefix) {
    return null;
  }

  const parts = prefix
    .split(/[/,-]/)
    .map((part) => part.trim())
    .filter(Boolean);

  const candidate = parts.at(-1) ?? '';
  if (!candidate) {
    return null;
  }

  const lower = candidate.toLocaleLowerCase('tr-TR');
  if (lower === province.toLocaleLowerCase('tr-TR')) {
    return null;
  }

  if (DISTRICT_REJECT_PATTERNS.some((pattern) => pattern.test(candidate))) {
    return null;
  }

  const cleaned = candidate.replace(/\b\d{4,5}\b$/g, '').trim();
  if (!cleaned || cleaned.toLocaleLowerCase('tr-TR') === province.toLocaleLowerCase('tr-TR')) {
    return null;
  }

  return cleaned;
}

function toBool(value) {
  return Boolean(value);
}

function normalizeStore(item) {
  if (!item?.LATITUDE || !item?.LONGITUDE) {
    return null;
  }

  const address = String(item.STORE_ADDRESS ?? '').trim();
  const provinceMatch = address ? findProvince(address) : { province: 'Türkiye', index: 0 };
  const province = provinceMatch.province;
  const district = address ? findDistrict(address, province, provinceMatch.index) : null;

  return {
    id: Number(item.STORE_ID),
    name: String(item.STORE_NAME ?? '').trim(),
    address,
    province,
    district,
    coordinates: {
      lat: Number(item.LATITUDE),
      lng: Number(item.LONGITUDE),
    },
    phone: item.STORE_PHONE ? String(item.STORE_PHONE).trim() : null,
    hours: {
      open: normalizeTime(item.STORE_OPEN_AT),
      close: normalizeTime(item.STORE_CLOSE_AT),
    },
    capabilities: {
      inShoppingCenter: toBool(item.IN_SHOPPING_CENTER),
      birthdayParty: toBool(item.BIRTH_DAY_PARTY),
      delivery: toBool(item.IS_DELIVERY_STORE),
      open24Hours: toBool(item.TWENTYFOUR_HRS || item.TWENYTFOUR_HRS_MDS),
      breakfast: toBool(item.BREAKFAST),
      mcdCafe: toBool(item.MCD_CAFE),
      driveThru: toBool(item.MC_DRIVE),
      kiosk: toBool(item.KIOSK),
      twoInOne: toBool(item.TWO_IN_ONE),
      iceCreamWindow: toBool(item.ICE_CREAM_WIND),
      nightService: toBool(item.NIGHT_SERVICE),
    },
  };
}

async function main() {
  const response = await fetch(SOURCE_URL, {
    method: 'POST',
    headers: {
      'content-type': 'application/x-www-form-urlencoded; charset=UTF-8',
    },
    body: new URLSearchParams({
      cityId: '0',
      subcity: '',
      avm: 'false',
      birthday: 'false',
      isDeliveryStore: 'false',
      open724: 'false',
      breakfast: 'false',
      mcdcafe: 'false',
    }),
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch source data: ${response.status} ${response.statusText}`);
  }

  const payload = await response.json();
  const normalized = Array.isArray(payload?.data)
    ? payload.data.map(normalizeStore).filter(Boolean)
    : [];

  const dataset = {
    generatedAt: new Date().toISOString(),
    sourceUrl: SOURCE_URL,
    sourceCount: Array.isArray(payload?.data) ? payload.data.length : normalized.length,
    totalCount: normalized.length,
    restaurants: normalized,
  };

  await mkdir(dirname(OUTPUT_FILE), { recursive: true });
  await writeFile(OUTPUT_FILE, `${JSON.stringify(dataset, null, 2)}\n`, 'utf8');
  console.log(`Wrote ${normalized.length} restaurant records to ${OUTPUT_FILE}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
