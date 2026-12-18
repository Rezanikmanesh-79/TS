"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var express_1 = require("express");
var pets_1 = require("./data/pets");
var PORT = 8000;
var app = (0, express_1.default)();
app.get('/', function (req, res) {
    res.json(pets_1.pet);
});
app.listen(PORT, function () {
    console.log("Listening on port: ", PORT);
});
