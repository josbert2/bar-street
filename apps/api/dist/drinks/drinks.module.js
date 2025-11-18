"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DrinksModule = void 0;
const common_1 = require("@nestjs/common");
const drinks_service_1 = require("./drinks.service");
const drinks_controller_1 = require("./drinks.controller");
let DrinksModule = exports.DrinksModule = class DrinksModule {
};
exports.DrinksModule = DrinksModule = __decorate([
    (0, common_1.Module)({
        controllers: [drinks_controller_1.DrinksController],
        providers: [drinks_service_1.DrinksService],
        exports: [drinks_service_1.DrinksService],
    })
], DrinksModule);
//# sourceMappingURL=drinks.module.js.map