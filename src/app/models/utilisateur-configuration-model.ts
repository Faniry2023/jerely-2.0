import { ChampForm } from "../helpers/champ-form";

export interface UtilisateurConfigurationModel {
    id: string;
    id_plateform: string;
    description: ChampForm[];
    is_photo: boolean;
    type_user: string;
}
