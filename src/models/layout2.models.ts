interface EventAction {
  text: string;
  value?: number;
}

export interface EventCardModel {
  title: string;
  actions: EventAction[];
  active: boolean;
}

interface GameFormatTag {
  title: string;
  subTitle: string;
  description: string;
  unlock: boolean;
  active: boolean;
  topTag?: boolean;
  soonTag?: boolean;
  disabled?: boolean;
}

interface GameFormatTagList {
  id: number;
  title: string;
  prefix: string;
  tags: GameFormatTag[];
}

export interface GameGroupModel {
  id: number;
  title: string;
  prefix: string;
  active: boolean;
  tagsList: GameFormatTagList[];
  events: EventCardModel[];
}

export interface StrategyRange {
  key: string;
  title: string;
  value: number;
  background: string;
  gradientPercent: number[];
}

export enum HeaderSize {
  Small = 0,
  Medium = 1,
  Large = 2,
}

export enum CardSymbol {
  Diamond = 1,
  Club = 2,
  Heart = 3,
  Spade = 4,
}

interface CardModel {
  symbol: CardSymbol;
  name: string;
}

export interface ReportModel {
  cards: CardModel[];
  check: number;
  bet1_5: number;
  bet4: number;
  allIn: number;
  evIP: number;
  evOOP: number;
  eqIP: number;
  eqOOP: number;
  eqrIP: number;
  eqrOOP: number;
}

interface PercentageModel {
  value: number | null;
  percent: number;
}

export interface RangeModel {
  key: string;
  win: PercentageModel;
  lose: PercentageModel;
}

export interface FilterCardsModel {
  primaryCard: CardSymbol;
  seconaryCard: CardSymbol;
}

export enum Direction {
  Vertical = 0,
  Horizontal = 1,
}

export enum HandComboHeight {
  RangeHeight = 0,
  FullHeight = 1,
  Normalized = 2,
}

export interface HandComboModel {
  height: HandComboHeight;
  direction: Direction;
  showLine: boolean;
}
