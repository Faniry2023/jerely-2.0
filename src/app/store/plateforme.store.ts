import { patchState, signalStore, withMethods, withState } from "@ngrx/signals";
import { AllDataPlHelper } from "../helpers/all-data-pl-helper";
import { PlateformConfigurationModel } from "../models/plateform-configuration-model";
import { PlateformModel } from "../models/plateform-model";
import { ProductConfigurationModel } from "../models/product-configuration-model";
import { UtilisateurConfigurationModel } from "../models/utilisateur-configuration-model";
import { inject } from "@angular/core";
import { PlateformeService } from "../services/plateforme/plateforme.service";
import { firstValueFrom } from "rxjs";
import { UpdatePlateformeInfo } from "../helpers/update-plateforme-info";

export interface PlateformeState{
    allDataPlateforme: AllDataPlHelper | null;
    listPlateforme: PlateformModel[] | [];
    plateforme: PlateformModel | null; 
    plateformeConfiguration: PlateformConfigurationModel | null;
    productConfiguration: ProductConfigurationModel | null;
    utilisateurConfiguration: UtilisateurConfigurationModel | null;
    updatePlateformeInfo: UpdatePlateformeInfo | null;
    isHavePl : boolean;
    isLoading: boolean;
    isError: boolean;
    error: string | null;
}

const initialState: PlateformeState = {
    allDataPlateforme: null,
    listPlateforme: [] as PlateformModel[],
    plateforme: null,
    plateformeConfiguration: null,
    productConfiguration: null,
    utilisateurConfiguration: null,
    updatePlateformeInfo: null,
    isHavePl: false,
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
        async Add(model: AllDataPlHelper, imgLogo: File, imgIco: File,isupdate: boolean){
            patchState(store,{isLoading: true, isError: false, error: null});
            try{
                const all_data = await firstValueFrom(service.add(model,imgLogo,imgIco,isupdate));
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
        async SelectPlateformToAllData(id_pl: string){
            patchState(store,{isLoading: true, isError: false, error: null});
            try{
                const pl_selected = await store.listPlateforme().find(pl => pl.id.toUpperCase() == id_pl.toUpperCase());
                const all_data_selected = await firstValueFrom(service.getAllData(id_pl.toUpperCase()));
                // alert("Plateforme sélectionnée: " + pl_selected?.name);
                if(pl_selected){
                    if(all_data_selected){
                        // alert("Plateforme sélectionnée: " + all_data_selected.plateforme!.name);
                        patchState(store,{isLoading:false, allDataPlateforme: all_data_selected, plateforme: pl_selected});
                    }
                    else{
                        patchState(store,{isLoading:false, isError:true, error:"Une erreur inattendue est survenue lors de la récupération des données du plateforme"});
                    }
                }else{
                    patchState(store,{isLoading:false, isError:true, error:"Une erreur inattendue est survenue lors de la séléction du plateforme"});
                }
            }catch(err: any){
                const errorMessage = err?.detail;
                patchState(store,{isLoading: false, isError: true, error: errorMessage})
                // toastr.error(errorMessage,'Erreur');
                //snackBar.open(errorMessage,'Fermer',{ duration: 5000, panelClass:'error-snackbar'});
            }
        },
        async SelectToUpdate(numberStep: number){
            patchState(store,{isLoading: true, isError: false, error: null});
            try{
                if(store.allDataPlateforme()){
                    const update_info: UpdatePlateformeInfo = {
                        all_data_pl_helper: store.allDataPlateforme()!,
                        number_step: numberStep
                    };
                    patchState(store,{isLoading:false, updatePlateformeInfo: update_info});
                }
            }catch(err: any){
                const errorMessage = err?.detail;
                patchState(store,{isLoading: false, isError: true, error: errorMessage})
                // toastr.error(errorMessage,'Erreur');
                //snackBar.open(errorMessage,'Fermer',{ duration: 5000, panelClass:'error-snackbar'});
            }
        },
        async ListPl(){
            patchState(store,{isLoading: true, isError: false, error: null});
            try{
                const lst_pl = await firstValueFrom(service.getAllPl());
                patchState(store,{isLoading:false, listPlateforme: lst_pl});
            }catch(err: any){
                const errorMessage = err?.detail;
                patchState(store,{isLoading: false, isError: true, error: errorMessage})
                // toastr.error(errorMessage,'Erreur');
                //snackBar.open(errorMessage,'Fermer',{ duration: 5000, panelClass:'error-snackbar'});
            }
        },
        async VerifyHavePl(){
            patchState(store,{isLoading: true, isError: false, error: null});
            try{
                const is_have = await firstValueFrom(service.verifHavePl());
                patchState(store,{isLoading:false, isHavePl: is_have});
            }catch(err: any){
                const errorMessage = err?.detail;
                patchState(store,{isLoading: false, isError: true, error: errorMessage})
                // toastr.error(errorMessage,'Erreur');
                //snackBar.open(errorMessage,'Fermer',{ duration: 5000, panelClass:'error-snackbar'});
            }
        },
    }))
)