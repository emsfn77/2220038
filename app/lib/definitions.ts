export type Category = '공원·자연' | '문화·역사' | '관광·상권' | '역·교통';

export type Forecast = {
  time: string;
  level: string;
  min: number;
  max: number;
  avg: number;
  score: number;
};

export type AgeRate = { label: string; rate: number };

export type RoadInfo = {
  index: string;
  message: string;
  speed: string;
};

export type PlaceData = {
  name: string;
  category: Category;
  level: string;
  message: string;
  min: number;
  max: number;
  avg: number;
  time: string;
  score: number;
  forecasts: Forecast[];
  best: Forecast | null;
  temp: string | null;
  sky: string | null;
  male: number | null;
  female: number | null;
  ages: AgeRate[];
  road: RoadInfo | null;
};
