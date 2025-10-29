import { Routes } from "@angular/router";
import { Tabla } from "./componentes/tabla/tabla";
import { Planetas } from "./componentes/planetas/planetas";
import { Cometas } from "./componentes/cometas/cometas";
import { Satelite } from "./componentes/satelite/satelite";
import { Black } from "./componentes/black/black";
import { Pulsar } from "./componentes/pulsar/pulsar";
import { Cumulos } from "./componentes/cumulos/cumulos";
import { Nebulosas } from "./componentes/nebulosas/nebulosas";
import { combineLatest } from "rxjs";
import { Galaxias } from "./componentes/galaxias/galaxias";
import { Supercumulos } from "./componentes/supercumulos/supercumulos";
import { Neutrones } from "./componentes/estrellas/neutrones/neutrones";
import { Enanas } from "./componentes/estrellas/enanas/enanas";
import { Supergigantes } from "./componentes/estrellas/supergigantes/supergigantes";

export const routes: Routes = [
    {path: 'c1', component:Tabla},
    {path: 'c2', component:Planetas},
    {path: 'c3', component:Cometas},
    {path: 'c4', component:Satelite},
    {path: 'c5', component:Black},
    {path: 'c6', component:Pulsar},
    {path: 'c6.1', component:Neutrones},
    {path: 'c6.2', component:Enanas},
    {path: 'c6.3', component:Supergigantes},
    {path: 'c7', component:Cumulos},
    {path: 'c8', component:Nebulosas},
    {path: 'c9', component:Galaxias},
    {path: 'c10', component:Supercumulos}
]