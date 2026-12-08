import { Component } from '@angular/core';
import { Reveal } from '../../reveal/reveal';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-products',
  imports: [RouterLink,Reveal],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products {

}
