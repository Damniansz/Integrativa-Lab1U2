import { Component, OnInit, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { IonContent } from '@ionic/angular/standalone';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [IonContent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class HomePage implements OnInit {
  constructor() {}

  ngOnInit() {
    // Importar los ES Modules de los Web Components
    import('../web-components/product-list.js').then(() => {
      console.log('Web Components cargados correctamente');
    });
    
    import('../web-components/shopping-cart.js').then(() => {
      console.log('Shopping Cart cargado correctamente');
    });
  }
}
