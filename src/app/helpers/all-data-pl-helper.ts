import { PlateformConfigurationModel } from "../models/plateform-configuration-model";
import { PlateformModel } from "../models/plateform-model";
import { ProductConfigurationModel } from "../models/product-configuration-model";
import { UtilisateurConfigurationModel } from "../models/utilisateur-configuration-model";

export interface AllDataPlHelper {
    plateforme: PlateformModel;
    plateformeConfiguration: PlateformConfigurationModel;
    utilisateurConfiguration: UtilisateurConfigurationModel;
    productConfiguration: ProductConfigurationModel
}
