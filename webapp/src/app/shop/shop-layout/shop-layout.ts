import { Component } from '@angular/core';
import {RouterOutlet} from '@angular/router';
import {ShopTopbar} from '../shared/shop-topbar/shop-topbar';
import {ShopFooter} from '../shared/shop-footer/shop-footer';

@Component({
  selector: 'app-shop-layout',
  imports: [
    RouterOutlet,
    ShopTopbar,
    ShopFooter
  ],
  templateUrl: './shop-layout.html',
  styleUrl: './shop-layout.scss',
})
export class ShopLayout {

}
