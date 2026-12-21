import { patchState, signalStore, withMethods, withState } from "@ngrx/signals";
import { AllDataPlHelper } from "../helpers/all-data-pl-helper";
import { PlateformConfigurationModel } from "../models/plateform-configuration-model";
import { PlateformModel } from "../models/plateform-model";
import { ProductConfigurationModel } from "../models/product-configuration-model";
import { UtilisateurConfigurationModel } from "../models/utilisateur-configuration-model";
import { inject } from "@angular/core";
import { PlateformeService } from "../services/plateforme/plateforme.service";
import { firstValueFrom } from "rxjs";

export interface PlateformeState{
    allDataPlateforme: AllDataPlHelper | null;
    plateforme: PlateformModel | null;
    plateformeConfiguration: PlateformConfigurationModel | null;
    productConfiguration: ProductConfigurationModel | null;
    utilisateurConfiguration: UtilisateurConfigurationModel | null;
    isLoading: boolean;
    isError: boolean;
    error: string | null;
}

const initialState: PlateformeState = {
    allDataPlateforme: null,
    plateforme: null,
    plateformeConfiguration: null,
    productConfiguration: null,
    utilisateurConfiguration: null,
    isLoading: false,
    isError: false,
    error: null
}

export const PlateformeStore = signalStore(
    { providedIn: 'root' },
    withState(initialState),
    withMethods((store,
        service = inject(PlateformeService),
    ) =>({
        async Add(model: AllDataPlHelper, imgLogo: File, imgIco: File){
            patchState(store,{isLoading: true, isError: false, error: null});
            try{
                const all_data = await firstValueFrom(service.add(model,imgLogo,imgIco));
                if(all_data){
                    patchState(store,{isLoading:false, allDataPlateforme: all_data});
                }
            }catch(err: any){
                const errorMessage = err?.detail;
                patchState(store,{isLoading: false, isError: true, error: errorMessage})
                // toastr.error(errorMessage,'Erreur');
                //snackBar.open(errorMessage,'Fermer',{ duration: 5000, panelClass:'error-snackbar'});
            }
        },
        async SelectPlateform(model: AllDataPlHelper, imgLogo: File, imgIco: File){
            patchState(store,{isLoading: true, isError: false, error: null});
            try{
                const all_data = await firstValueFrom(service.add(model,imgLogo,imgIco));
                if(all_data){
                    patchState(store,{isLoading:false, allDataPlateforme: all_data});
                }
            }catch(err: any){
                const errorMessage = err?.detail;
                patchState(store,{isLoading: false, isError: true, error: errorMessage})
                // toastr.error(errorMessage,'Erreur');
                //snackBar.open(errorMessage,'Fermer',{ duration: 5000, panelClass:'error-snackbar'});
            }
        },
    }))
)