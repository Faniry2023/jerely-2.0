import { Component } from '@angular/core';
import { Reveal } from '../../reveal/reveal';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-price',
  imports: [RouterLink,Reveal],
  templateUrl: './price.html',
  styleUrl: './price.css',
})
export class Price {

}
