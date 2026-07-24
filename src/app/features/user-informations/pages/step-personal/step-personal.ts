import { Component, computed, inject } from '@angular/core';
import { Router } from '@angular/router';
import { CurriculumFormStore } from '../../../../core/services/curriculum-form-store';
import { ReactiveFormsModule } from '@angular/forms';
import { StatesAndCitiesApi } from '../../../../core/services/states-and-cities-api';
import { rxResource, toSignal } from '@angular/core/rxjs-interop';
import { tap } from 'rxjs';
import { InputValidationDirective } from '../../../../shared/directives/input-validatrion-directive';

@Component({
  selector: 'app-step-personal',
  imports: [ReactiveFormsModule, InputValidationDirective],
  templateUrl: './step-personal.html',
})
export class StepPersonal {
  readonly _curriculumFormStore = inject(CurriculumFormStore);
  private readonly _router = inject(Router);
  private readonly _statesAndCitiesApi = inject(StatesAndCitiesApi);

  get stateCity() {
    return this._curriculumFormStore.personalFormGroup.get('city');
  }

  get stateControl() {
    return this._curriculumFormStore.personalFormGroup.get('state');
  }

  stateSelected = toSignal<string>(
    this.stateControl!.valueChanges.pipe(
      tap(() => {
        this.stateCity?.setValue('', {
          emitEvent: false,
        });
      }),
    ),
    {
      initialValue: this.stateControl?.value || '',
    },
  );

  stateResource = rxResource({
    params: () => true,
    stream: () => this._statesAndCitiesApi.getStates(),
  });

  cityResource = rxResource({
    params: () => {
      const state = this.stateSelected();
      return state ? state : undefined;
    },
    stream: ({ params }) => this._statesAndCitiesApi.getCitiesByState(params),
  });

  citiesList = computed(() => {
    const ERROR_ON_RESPONSE = !!this.cityResource.error();

    if (ERROR_ON_RESPONSE) {
      return [];
    }

    return this.cityResource.value();
  });

  statesList = computed(() => {
    const ERROR_ON_RESPONSE = !!this.stateResource.error();

    if (ERROR_ON_RESPONSE) {
      return [];
    }

    return this.stateResource.value();
  });

  goToProfessional() {
    this._router.navigate(['/professional']);
  }
}
