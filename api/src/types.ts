export type Currency = 'UF' | 'CLP';

export interface ConvertRequestBody {
  amount: number;
  to: Currency;
}

export type UFValue = number;

export interface MindicadorSerie {
  valor: UFValue;
}

export interface MindicadorResponse {
  serie: MindicadorSerie[];
}
