import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, Observable, throwError } from 'rxjs';
import { AllDataPlHelper } from '../../helpers/all-data-pl-helper';
import { PlateformModel } from '../../models/plateform-model';

@Injectable({
  providedIn: 'root',
})
export class PlateformeService {
  private baseUrl = "https://jerely.runasp.net/";
  // private baseUrl = "https://localhost:7207/";
  private httpClient = inject(HttpClient);

  add(model: AllDataPlHelper, imgLogo: File, imgIco: File, isupdate: boolean): Observable<AllDataPlHelper>{
    const form = new FormData();
    form.append("all_data_pl", JSON.stringify(model));
    form.append("logo", imgLogo);
    form.append("ico", imgIco);
    console.log(form);
    if(isupdate){
      return this.httpClient.put<AllDataPlHelper>(this.baseUrl + 'api/pl/update', form, {withCredentials:true})
      .pipe(catchError(this.handleError));
    }else{
      return this.httpClient.post<AllDataPlHelper>(this.baseUrl + 'api/pl/new', form, {withCredentials:true})
      .pipe(catchError(this.handleError));
    }
  }
  getAllPl():Observable<PlateformModel[]>{
    return this.httpClient.get<PlateformModel[]>(this.baseUrl + 'api/pl/all', {withCredentials:true})
    .pipe(catchError(this.handleError));
  }
  verifHavePl():Observable<boolean>{
    return this.httpClient.get<boolean>(this.baseUrl + 'api/pl/all', {withCredentials:true})
    .pipe(catchError(this.handleError));
  }
  getAllData(id_pl: string):Observable<AllDataPlHelper>{
    return this.httpClient.get<AllDataPlHelper>(this.baseUrl + 'api/verify/pl' + id_pl, {withCredentials:true})
    .pipe(catchError(this.handleError));
  }

  private handleError(error: HttpErrorResponse) {
    if (error.error?.title && error.error?.detail) {
      // Erreur ProblemDetails (provenant de .NET 8)
      return throwError(() => ({
        status: error.status,
        title: error.error.title,
        detail: error.error.detail
      }));
    }
    // Erreur générique
    return throwError(() => ({
      status: error.status,
      title: "Erreur inconnue",
      detail: "Une erreur inattendue est survenue."
    }));
  }
}
