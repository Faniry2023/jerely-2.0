import { Component } from '@angular/core';
import { Reveal } from '../../reveal/reveal';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-home',
  imports: [RouterLink,Reveal],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

}
