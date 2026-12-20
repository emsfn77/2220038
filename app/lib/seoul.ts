import { PLACES } from './places';
import { quietScore } from './score';
import type { AgeRate, Category, Forecast, PlaceData, RoadInfo } from './definitions';

const BASE_URL = 'http://openapi.seoul.go.kr:8088';

function toNumber(value: unknown): number {
  const n = Number(value);
  return Number.isFinite(n) ? n : 0;
}

function first(value: any): any {
  return Array.isArray(value) ? value[0] : value;
}

const AGE_KEYS: [string, string][] = [
  ['PPLTN_RATE_0', '0~9세'],
  ['PPLTN_RATE_10', '10대'],
  ['PPLTN_RATE_20', '20대'],
  ['PPLTN_RATE_30', '30대'],
  ['PPLTN_RATE_40', '40대'],
  ['PPLTN_RATE_50', '50대'],
  ['PPLTN_RATE_60', '60대'],
  ['PPLTN_RATE_70', '70대 이상'],
];

export function parseCityData(name: string, category: Category, json: any): PlaceData {
  const live = first(json?.CITYDATA?.LIVE_PPLTN_STTS);
  if (!live) {
    throw new Error(`${name}: 인구 데이터가 응답에 없습니다.`);
  }

  const min = toNumber(live.AREA_PPLTN_MIN);
  const max = toNumber(live.AREA_PPLTN_MAX);
  const avg = Math.round((min + max) / 2);
  const level: string = live.AREA_CONGEST_LVL ?? '알 수 없음';

  const rawForecasts: any[] = Array.isArray(live.FCST_PPLTN) ? live.FCST_PPLTN : [];
  const forecasts: Forecast[] = rawForecasts.map((f) => {
    const fMin = toNumber(f.FCST_PPLTN_MIN);
    const fMax = toNumber(f.FCST_PPLTN_MAX);
    const fAvg = Math.round((fMin + fMax) / 2);
    const fLevel: string = f.FCST_CONGEST_LVL ?? '알 수 없음';
    return {
      time: String(f.FCST_TIME ?? ''),
      level: fLevel,
      min: fMin,
      max: fMax,
      avg: fAvg,
      score: quietScore(fLevel, fAvg),
    };
  });

  let best: Forecast | null = null;
  for (const f of forecasts.slice(0, 4)) {
    const hour = Number(f.time.slice(11, 13));
    if (hour >= 8 && hour <= 23) {
      if (best === null || f.score > best.score) best = f;
    }
  }

  const ages: AgeRate[] = AGE_KEYS.filter(([key]) => live[key] !== undefined).map(
    ([key, label]) => ({ label, rate: toNumber(live[key]) }),
  );

  const roadRoot = first(json?.CITYDATA?.ROAD_TRAFFIC_STTS);
  const roadAvg = first(roadRoot?.AVG_ROAD_DATA);
  const road: RoadInfo | null = roadAvg
    ? {
        index: String(roadAvg.ROAD_TRAFFIC_IDX ?? ''),
        message: String(roadAvg.ROAD_MSG ?? ''),
        speed: String(roadAvg.ROAD_TRAFFIC_SPD ?? ''),
      }
    : null;

  const weather = first(json?.CITYDATA?.WEATHER_STTS);

  return {
    name,
    category,
    level,
    message: String(live.AREA_CONGEST_MSG ?? ''),
    min,
    max,
    avg,
    time: String(live.PPLTN_TIME ?? ''),
    score: quietScore(level, avg),
    forecasts,
    best,
    temp: weather?.TEMP ? String(weather.TEMP) : null,
    sky: weather?.SKY_STTS ? String(weather.SKY_STTS) : null,
    male: live.MALE_PPLTN_RATE !== undefined ? toNumber(live.MALE_PPLTN_RATE) : null,
    female: live.FEMALE_PPLTN_RATE !== undefined ? toNumber(live.FEMALE_PPLTN_RATE) : null,
    ages,
    road: road && (road.index || road.message) ? road : null,
  };
}

export async function fetchPlace(name: string, category: Category): Promise<PlaceData> {
  const key = process.env.SEOUL_API_KEY;
  if (!key) {
    throw new Error('SEOUL_API_KEY 환경변수가 설정되지 않았습니다.');
  }

  const url = `${BASE_URL}/${key}/json/citydata/1/5/${encodeURIComponent(name)}`;

  const res = await fetch(url, { next: { revalidate: 300 } });

  if (!res.ok) {
    throw new Error(`${name}: HTTP ${res.status}`);
  }
  const json = await res.json();

  if (!json?.CITYDATA && json?.RESULT) {
    throw new Error(`${name}: ${json.RESULT.MESSAGE ?? json.RESULT.CODE ?? '요청 실패'}`);
  }

  return parseCityData(name, category, json);
}

export async function fetchAllPlaces(): Promise<{ places: PlaceData[]; failed: string[] }> {
  const results = await Promise.allSettled(PLACES.map((p) => fetchPlace(p.name, p.category)));

  const places: PlaceData[] = [];
  const failed: string[] = [];
  results.forEach((r, i) => {
    if (r.status === 'fulfilled') places.push(r.value);
    else failed.push(PLACES[i].name);
  });

  return { places, failed };
}

export function categoryOf(name: string): Category {
  return PLACES.find((p) => p.name === name)?.category ?? '관광·상권';
}
