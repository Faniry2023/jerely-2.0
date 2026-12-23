import { Component, inject, input, model, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatIcon } from '@angular/material/icon';
import { ChampForm } from '../../../../helpers/champ-form';
import { PlateformConfigurationModel } from '../../../../models/plateform-configuration-model';
import { PlateformModel } from '../../../../models/plateform-model';
import { UtilisateurConfigurationModel } from '../../../../models/utilisateur-configuration-model';
import { ProductConfigurationModel } from '../../../../models/product-configuration-model';
import { AuthStore } from '../../../../store/auth.store';
import { PlateformeStore } from '../../../../store/plateforme.store';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { AllDataPlHelper } from '../../../../helpers/all-data-pl-helper';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { LoadingPop } from '../../../loading-pop/loading-pop';
import { ErrorDialog } from '../../../error-dialog/error-dialog';
import { UpdatePlateformeInfo } from '../../../../helpers/update-plateforme-info';

@Component({
  selector: 'app-new',
  imports: [ReactiveFormsModule, MatIcon, MatProgressSpinnerModule],
  templateUrl: './new.html',
  styleUrl: './new.css',
})
export class New implements OnInit {

  new_pl = model.required<boolean>();
  isUpdate = model.required<boolean>();
  //updateinfo = input<UpdatePlateformeInfo>();
  updateinfo = signal<UpdatePlateformeInfo | null>(null);

  authStore = inject(AuthStore);
  defaultimg = "nos-client/m.jpg";
  fb = inject(FormBuilder);
  imgPreviewLogo = signal<string | null>(null);
  imgFileLogo = signal<File | null>(null);
  imgPreviewIco = signal<string | null>(null);
  imgFileIco = signal<File | null>(null);
  step_list = signal<number[]>([0, 1]);
  step = signal(1);
  champsUti = signal<ChampForm[]>([]);
  champsProd = signal<ChampForm[]>([]);
  addPhoto_user = signal<boolean>(false);
  addPhoto_product = signal<number>(2);
  title = signal<string[]>(["identité du plateforme", "Configuration du plateforme", "Configuration utilisateur", "Produit de votre plateforme"]);

  plateformeStore = inject(PlateformeStore);
  private dialog = inject(MatDialog);
  private dialogRef?: MatDialogRef<LoadingPop>;

  //temp save
  conf_plat = signal<PlateformConfigurationModel | null>(null);
  id_pla = signal<PlateformModel | null>(null);
  config_user = signal<UtilisateurConfigurationModel | null>(null);
  config_prod = signal<ProductConfigurationModel | null>(null);

  async ngOnInit() {
    this.updateinfo.set(this.plateformeStore.updatePlateformeInfo());
    if (this.isUpdate()) {
      if (this.updateinfo() != null) {
        this.id_pla.set(this.updateinfo()?.all_data_pl_helper.plateforme!);
        this.conf_plat.set(this.updateinfo()?.all_data_pl_helper.plateformeConfiguration!);
        this.config_user.set(this.updateinfo()?.all_data_pl_helper.utilisateurConfiguration!);
        this.config_prod.set(this.updateinfo()?.all_data_pl_helper.productConfiguration!);
        this.fill_form_group_to_update(this.updateinfo()?.all_data_pl_helper!);
        this.update(this.updateinfo()?.number_step!);
      }
    } else {
      this.reset_all();
    }

  }
  //identity plateform - STEP 1
  id_plFormGroup = this.fb.group({
    pl_type: ['', [Validators.required]],
    name: ['', [Validators.required]],
    slug: ['', [Validators.required]],
    des: ['', [Validators.required]],
    name_compagny: ['', [Validators.required]],
    email: ['', [Validators.required, Validators.email]],
  })

  //configuration plateform - STEP 2
  id_confFormGroup = this.fb.group({
    c_p: ['#000000', [Validators.required]],
    c_s: ['#000000', [Validators.required]],
    bac: ['#000000', [Validators.required]],
    theme: ['Clair', [Validators.required]],
    devise: ['Ariary', [Validators.required]],
    zone: ['Madagascar', [Validators.required]],
  })

  //configuration User - STEP 3
  conf_userFormGroup = this.fb.group({
    type_user: ['', [Validators.required]]
  })

  //configuration Product - STEP 4
  conf_prodFormGroup = this.fb.group({
    nb_photo: [1],
    md_pay: ['', [Validators.required]],
    add_number_prod: [true, [Validators.required]]
  })
  reset_all() {
    this.id_plFormGroup.reset();
    this.id_confFormGroup.reset();
    this.conf_userFormGroup.reset();
    this.conf_prodFormGroup.reset();
    this.imgFileLogo.set(null);
    this.imgPreviewLogo.set(null);
    this.imgFileIco.set(null);
    this.imgPreviewIco.set(null);
  }
  canSubmit(): boolean {
    switch (this.step()) {
      case 1:
        return this.id_plFormGroup.valid;
      case 2:
        console.log('isupdate : ' + this.isUpdate());
        return this.test_photo();
      case 3:
        return this.conf_userFormGroup.valid;
      case 4:
        return this.test_photo_product();
      default:
        return true;
    }
  }
  test_photo(): boolean {
    if (!this.isUpdate()) {
      return this.id_confFormGroup.valid && !!this.imgFileLogo() && !!this.imgFileIco();
    }
    return true;
  }
  private readonly validator_for_product = [Validators.required, Validators.max(5), Validators.min(2)];
  test_photo_product(): boolean {
    const controlForm = this.conf_prodFormGroup.get('nb_photo');
    if (this.addPhoto_product() == 0) {
      controlForm?.addValidators(this.validator_for_product);
    } else {
      controlForm?.removeValidators(this.validator_for_product);
    }
    controlForm?.updateValueAndValidity();
    return this.conf_prodFormGroup.valid;
  }

  fill_form_group_to_update(allData: AllDataPlHelper) {
    //STEP 1 - New plateforme
    this.id_plFormGroup.patchValue({
      pl_type: allData.plateforme.pl_type,
      name: allData.plateforme.name,
      slug: allData.plateforme.slug,
      des: allData.plateforme.description,
      name_compagny: allData.plateforme.compagny_name,
      email: allData.plateforme.email
    })


    //STEP 2 - Config plateforme
    this.id_confFormGroup.patchValue({
      c_p: allData.plateformeConfiguration.primary_color,
      c_s: allData.plateformeConfiguration.secondary_color,
      bac: allData.plateformeConfiguration.background,
      theme: (allData.plateformeConfiguration.theme) ? 'Clair' : 'Nuit',
      devise: allData.plateformeConfiguration.currency,
      zone: allData.plateformeConfiguration.timezone
    })
    this.imgPreviewLogo.set(allData.plateformeConfiguration.logo);
    this.imgPreviewIco.set(allData.plateformeConfiguration.favicon);

    //STEP 3 - Config user
    this.conf_userFormGroup.patchValue({
      type_user: allData.utilisateurConfiguration.type_user
    });
    this.champsUti.set(allData.utilisateurConfiguration.description);
    this.addPhoto_user.set(allData.utilisateurConfiguration.is_photo);



    //STEP 4 - Config prod
    this.conf_prodFormGroup.patchValue({
      nb_photo: allData.productConfiguration.nombre_photo,
      md_pay: allData.productConfiguration.mode_paiemnt,
      add_number_prod: allData.productConfiguration.add_number_product
    });
    this.champsProd.set(allData.productConfiguration.description);
    this.addPhoto_product.set(allData.productConfiguration.nombre_photo == 0 ? 2 : (allData.productConfiguration.nombre_photo == 1 ? 1 : 0));
  }
  go_back() {
    this.isUpdate.set(false);
    console.log('go back update : ' + this.isUpdate());
    this.new_pl.set(false);
  }

  async add() {
    console.log(this.canSubmit());

    //Verification de validation
    if (!this.canSubmit()) {
      alert('Tout les champs sont obligatoire');
      return;
    };

    //STEP 1
    if (this.step() == 1) {
      const type_pl = this.id_plFormGroup.value.pl_type;
      var name_code = "";
      switch(type_pl){
        case "e-commerce":
          name_code = 'jrl-e';
          break;
        case "e-learning":
          name_code = 'jrl-l';
          break;
        default:
          name_code = 'not found';
          break;
      }
      const id_pl: PlateformModel = {
        id: this.isUpdate() ? this.id_pla()?.id! : '',
        id_client: this.authStore.login()?.id!,
        pl_type: this.id_plFormGroup.value.pl_type!,
        name: this.id_plFormGroup.value.name!,
        slug: this.id_plFormGroup.value.slug!,
        description: this.id_plFormGroup.value.des!,
        compagny_name: this.id_plFormGroup.value.name_compagny!,
        email: this.id_plFormGroup.value.email!,
        statut: true,
        created_at: '',
        update_at: '',
        code: name_code
      }
      this.id_pla.set(id_pl);
    }


    //STEP 2
    if (this.step() == 2) {
      const id_pl_conf: PlateformConfigurationModel = {
        id: this.isUpdate() ? this.conf_plat()?.id! : '',
        id_plateform: this.isUpdate() ? this.conf_plat()?.id_plateform! : '',
        logo: '',
        favicon: '',
        primary_color: this.id_confFormGroup.value.c_p!,
        secondary_color: this.id_confFormGroup.value.c_s!,
        background: this.id_confFormGroup.value.bac!,
        theme: (this.id_confFormGroup.value.theme! == 'Clair') ? true : false,
        currency: this.id_confFormGroup.value.devise!,
        timezone: this.id_confFormGroup.value.zone!
      }
      this.conf_plat.set(id_pl_conf);
    }

    //Step 3
    if (this.step() == 3) {
      const conf_user: UtilisateurConfigurationModel = {
        id: this.isUpdate() ? this.config_user()?.id! : '',
        id_plateform: this.isUpdate() ? this.config_user()?.id_plateform! : '',
        description: this.champsUti(),
        is_photo: this.addPhoto_user(),
        type_user: this.conf_userFormGroup.value.type_user!
      }
      this.config_user.set(conf_user);
    }

    //Step 4
    if (this.step() == 4) {
      var nb_photo = 0;
      switch (this.addPhoto_product()) {
        case 1:
          nb_photo = 1;
          break;
        case 0:
          nb_photo = this.conf_prodFormGroup.value.nb_photo!
          break;
        default:
          nb_photo = 0;
      }
      const conf_pro: ProductConfigurationModel = {
        id: this.isUpdate() ? this.config_prod()?.id! : '',
        id_plateforme: this.isUpdate() ? this.config_prod()?.id_plateforme! : '',
        description: this.champsProd(),
        is_photo: (this.addPhoto_product() == 2) ? false : true,
        nombre_photo: nb_photo,
        mode_paiemnt: this.conf_prodFormGroup.value.md_pay!,
        add_number_product: this.conf_prodFormGroup.value.add_number_prod!,
      }
      this.config_prod.set(conf_pro);

      //SAuvegarde de tout les donnée
      const all_data: AllDataPlHelper = {
        plateforme: this.id_pla()!,
        plateformeConfiguration: this.conf_plat()!,
        utilisateurConfiguration: this.config_user()!,
        productConfiguration: this.config_prod()!
      }

      this.loading();
      await this.plateformeStore.Add(all_data, this.imgFileLogo()!, this.imgFileIco()!,this.isUpdate());

      if (!this.plateformeStore.isLoading()) {
        this.dialogRef?.close();
      }
      if (this.plateformeStore.isError()) {
        this.errorDial(this.plateformeStore.error()!);
      } else {
        this.id_plFormGroup.reset();
        this.id_confFormGroup.reset();
        this.conf_userFormGroup.reset();
        this.conf_prodFormGroup.reset();
        this.step_list.set([0, 1]);
        this.step.set(1);
        this.conf_plat.set(null);
        this.id_pla.set(null);
        this.config_user.set(null);
        this.config_prod.set(null);
        this.new_pl.set(false);
        // alert('Enregistrement avec succes!');
      }




    }

    if (this.step() < 4) {
      this.next_step();
    }
  }
  loading() {
    this.dialogRef = this.dialog.open(LoadingPop, {
      disableClose: true,
      panelClass: 'loading-dialog',
      backdropClass: 'loading-backdrop'
    })
  }
  errorDial(msg: string) {
    this.dialog.open(ErrorDialog, {
      width: '450px',
      maxWidth: '92vw',
      maxHeight: '85vh',
      exitAnimationDuration: '200ms',
      enterAnimationDuration: '200ms',
      autoFocus: false,
      panelClass: 'book-dialog-panel',
      disableClose: true,
      data: {
        'msg': msg,
      }
    })
  }
  next_step() {
    this.step.set(this.step() + 1);
    if (this.step() > 4) {
      // this.step.set(0);
      // this.step_list.set([0])
      alert('tout est ok mantenant');
    } else {
      if (this.step() == 3) {
        console.log('on est setp :' + this.step())
        console.log(this.conf_plat());
      }
      if (this.step() == 4) {
        console.log('on est setp :' + this.step())
        console.log(this.conf_plat());
      }
      this.step_list.update(l => [...l, this.step()]);
    }
  }
  min() {
    if (this.step() != 0) {
      this.step.set(this.step() - 1);
      this.step_list.update(l => l.filter(x => x != (this.step() + 1)));
    }
  }
  update(number_step: number) {
    this.step_list.set([]);
    for (let index = 0; index <= number_step; index++) {
      const element = number_step;
      this.step_list.update(l => [...l, index]);
    }
    this.step.set(number_step + 1);
    this.min();
  }
  //recuperation d'image
  onFileChange(event: Event, name: string) {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];

    if (!file) return;

    const allowed = ['image/png', 'image/jpeg', 'image/webp'];
    if (!allowed.includes(file.type)) {
      alert('Le fichier doit être une image PNG, JPG ou WEBP');
      input.value = '';
      return;
    }

    // libère l'ancien aperçu s'il existait, évite les fuites mémoire
    const previous = (name == 'logo') ? this.imgPreviewLogo() : this.imgPreviewIco();
    if (previous) URL.revokeObjectURL(previous);

    if (name == 'logo') {
      this.imgFileLogo.set(file);
      this.imgPreviewLogo.set(URL.createObjectURL(file));
      console.log('logo file : ' + this.imgFileLogo());
    } else {
      this.imgFileIco.set(file);
      this.imgPreviewIco.set(URL.createObjectURL(file));
      console.log('ico file : ' + this.imgFileIco());
    }
  }

  ajouter(input: HTMLInputElement, select: HTMLSelectElement) {
    const name = input.value.trim();
    const type = select.value;
    if (!name || !type) return; // vide ou seulement des espaces : on ignore

    if (this.step() == 3) {
      // refuser deux champs avec le même nom
      if (this.champsUti().some(c => c.name.toLowerCase() === name.toLowerCase())) return;

      this.champsUti.update(liste => [...liste, { name, type }]);
    }
    if (this.step() == 4) {
      // refuser deux champs avec le même nom
      if (this.champsProd().some(c => c.name.toLowerCase() === name.toLowerCase())) return;

      this.champsProd.update(liste => [...liste, { name, type }]);
    }

    input.value = '';
    select.selectedIndex = 0; // remet le titre « Type »
    input.focus();
  }
  delete(index: number) {
    if (this.step() == 3) {
      this.champsUti.update(liste => liste.filter((_, i) => i !== index));
    }
    if (this.step() == 4) {
      this.champsProd.update(liste => liste.filter((_, i) => i !== index));
    }

  }
}
