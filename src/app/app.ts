import { Component, AfterViewInit } from '@angular/core';

import {
    Router,
    RouteConfigLoadStart,
    RouteConfigLoadEnd,
    NavigationCancel,
    RouterOutlet,
} from '@angular/router';

import { NgSelectConfig } from '@ng-select/ng-select';
import { NgbDatepickerConfig } from '@ng-bootstrap/ng-bootstrap';
import { take } from 'rxjs';

@Component({
    selector: 'app-root',
    imports: [RouterOutlet],
    templateUrl: './app.html',
    styleUrl: './app.css',
})
export class App {
    public carregandoModulos: boolean = false;

    constructor(
        private router: Router,
        private config: NgSelectConfig,
        private dpConfig: NgbDatepickerConfig
    ) {
        this.config.notFoundText = 'Nenhum resultado encontrado';
        this.config.loadingText = 'Carregando...';
        this.config.clearAllText = 'Limpar tudo';
        this.config.typeToSearchText = 'Digite para pesquisar';
        this.config.addTagText = 'Adicionar';
        this.dpConfig.outsideDays = 'collapsed';
        this.dpConfig.firstDayOfWeek = 1;
    }

    ngAfterViewInit() {
        this.router.events.pipe(take(1)).subscribe((event) => {
            if (event instanceof RouteConfigLoadStart) {
                this.carregandoModulos = true;
            } else if (event instanceof RouteConfigLoadEnd || event instanceof NavigationCancel) {
                this.carregandoModulos = false;
            }
        });
    }
}
