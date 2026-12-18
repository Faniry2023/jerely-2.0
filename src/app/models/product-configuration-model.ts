import { ChampForm } from "../helpers/champ-form";

export interface ProductConfigurationModel {
    id: string;
    id_plateforme: string;
    description: ChampForm[];
    is_photo: boolean;
    nombre_photo: number;
    mode_paiemnt: string;
    add_number_product: boolean;
}
