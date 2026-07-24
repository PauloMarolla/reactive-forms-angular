import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { IStateResponse } from '../../shared/models/state-response';
import { ICityResponse } from '../../shared/models/city-response';

@Injectable({
  providedIn: 'root',
})
export class StatesAndCitiesApi {
  private readonly _httpClient = inject(HttpClient);

  getStates() {
    return this._httpClient.get<IStateResponse[]>(
      'https://servicodados.ibge.gov.br/api/v1/localidades/estados',
    );
  }

  getCitiesByState(state: string) {
    return this._httpClient.get<ICityResponse[]>(
      `https://servicodados.ibge.gov.br/api/v1/localidades/estados/${state}/municipios`,
    );
  }
}
