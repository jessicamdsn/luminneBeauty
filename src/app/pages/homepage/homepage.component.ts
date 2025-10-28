import { Component } from '@angular/core';
import { NavbarComponent } from '../../components/navbar/navbar.component';
import { HomePanelComponent } from '../../components/home-panel/home-panel.component';
import { CardsDataComponent } from '../../components/cards-data/cards-data.component';

@Component({
  selector: 'app-homepage',
  standalone: true,
  imports: [
    NavbarComponent,
    HomePanelComponent,
    CardsDataComponent
  ],
  templateUrl: './homepage.component.html',
  styleUrl: './homepage.component.scss'
})
export class HomepageComponent {
cardsData= [
  {
    image: 'assets/images/category1.jpg',
    title: 'Maquiagem Vegana',
    description: 'Produtos livres de crueldade e ingredientes de origem animal.'
  }
]
}
