import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-cards-data',
  standalone: true,
  imports: [
    CommonModule
  ],
  templateUrl: './cards-data.component.html',
  styleUrl: './cards-data.component.scss'
})
export class CardsDataComponent {
  @Input() cardsData: any[] = [];
  @Input() title: string = '';

}
