import { Component, OnInit } from '@angular/core';
import { Serie } from '../serie';
import { SerieService } from '../serie.service';
@Component({
  selector: 'app-serie-list',
  standalone: false,
  templateUrl: './serie-list.component.html',
  styleUrl: './serie-list.component.css',
})

export class SerieListComponent implements OnInit {
  series: Serie[] = [];
  selectedSerie: Serie | null = null;

showSerieDetail(serie: Serie): void {
  this.selectedSerie = serie;
}
  constructor(private serieService: SerieService) { }

getSeriesList() {
  this.serieService.getSeries().subscribe((series) => {
    this.series = series;
  });
}
  getAverageSeasons(): number {
    if (this.series.length === 0) {
      return 0;
    }
    let totalSeasons = 0;
    this.series.forEach((serie) => {
      totalSeasons += serie.seasons;
    });
    return Math.round(totalSeasons / this.series.length);
  }
  ngOnInit(){
    this.getSeriesList();
  }
}
