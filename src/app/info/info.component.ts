import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MealsService } from '../meals.service';
interface Meal {
  idMeal: string;
  strMeal: string;
  strDrinkAlternate: any;
  strCategory: string;
  strArea: string;
  strInstructions: string;
  strMealThumb: string;
  strTags?: string;
  strYoutube: string;
  strIngredient1: string;
  strIngredient2: string;
  strIngredient3: string;
  strIngredient4: string;
  strIngredient5: string;
  strIngredient6: string;
  strIngredient7: string;
  strIngredient8: string;
  strIngredient9: string;
  strIngredient10: string;
  strIngredient11: string;
  strIngredient12: string;
  strIngredient13: string;
  strIngredient14: string;
  strIngredient15: string;
  strIngredient16?: string;
  strIngredient17?: string;
  strIngredient18?: string;
  strIngredient19?: string;
  strIngredient20?: string;
  strMeasure1: string;
  strMeasure2: string;
  strMeasure3: string;
  strMeasure4: string;
  strMeasure5: string;
  strMeasure6: string;
  strMeasure7: string;
  strMeasure8: string;
  strMeasure9: string;
  strMeasure10: string;
  strMeasure11: string;
  strMeasure12: string;
  strMeasure13: string;
  strMeasure14: string;
  strMeasure15: string;
  strMeasure16?: string;
  strMeasure17?: string;
  strMeasure18?: string;
  strMeasure19?: string;
  strMeasure20?: string;
  strSource?: string;
  strImageSource: any;
  strCreativeCommonsConfirmed: any;
  dateModified: any;
}
@Component({
  selector: 'app-info',
  imports: [],
  templateUrl: './info.component.html',
  styleUrl: './info.component.scss',
})
export class InfoComponent {
  num: number = 1;
  id: any;
  data: any;
  meals: any;
  $: any;
  constructor(private route: ActivatedRoute, private serve: MealsService) {
    this.id = this.route.snapshot.paramMap.get('id');
  }
  ngOnInit() {
    this.getProduct();
  }
  getProduct() {
    this.serve.getProductById(this.id).subscribe({
      next: (res) => {
        this.data = res.meals[0];
        console.log(res);
      },
    });
  }

  objectKey(obj: any){
    return Object.keys(obj);
  }
}
